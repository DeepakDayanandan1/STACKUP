import json

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_http_methods


def _serialize_user(user):
    return {
        'id': user.pk,
        'username': user.get_username(),
        'email': user.email,
        'first_name': user.first_name,
        'last_name': user.last_name,
        'is_active': user.is_active,
        'date_joined': user.date_joined.isoformat(),
    }


def _development_only_response():
    if not settings.DEBUG:
        return JsonResponse({'error': 'User endpoints are available only in development.'}, status=404)
    return None


@csrf_exempt
@require_http_methods(['GET', 'POST'])
def user_list(request):
    error = _development_only_response()
    if error:
        return error

    User = get_user_model()
    if request.method == 'GET':
        users = User.objects.filter(is_superuser=False).order_by('id')
        return JsonResponse({'users': [_serialize_user(user) for user in users]})

    if request.content_type != 'application/json':
        return JsonResponse(
            {'error': 'Content-Type must be application/json.'},
            status=415,
        )

    try:
        payload = json.loads(request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({'error': 'Request body must be valid JSON.'}, status=400)

    if not isinstance(payload, dict):
        return JsonResponse({'error': 'Request body must be a JSON object.'}, status=400)

    allowed_fields = {'username', 'email', 'first_name', 'last_name', 'password'}
    unknown_fields = set(payload) - allowed_fields
    if unknown_fields:
        return JsonResponse(
            {'errors': {'fields': [f'Unknown fields: {", ".join(sorted(unknown_fields))}.']}},
            status=400,
        )

    errors = {}
    for field in ('username', 'password'):
        if field not in payload:
            errors[field] = ['This field is required.']

    values = {}
    for field in ('username', 'email', 'first_name', 'last_name', 'password'):
        if field not in payload:
            continue
        value = payload[field]
        if not isinstance(value, str):
            errors[field] = ['Must be a string.']
        else:
            values[field] = value.strip() if field != 'password' else value

    if errors:
        return JsonResponse({'errors': errors}, status=400)

    user = User(
        username=values['username'],
        email=values.get('email', ''),
        first_name=values.get('first_name', ''),
        last_name=values.get('last_name', ''),
    )
    try:
        user.full_clean(exclude=['password'])
        validate_password(values['password'], user)
    except ValidationError as exc:
        if hasattr(exc, 'message_dict'):
            validation_errors = exc.message_dict
        else:
            validation_errors = {'password': exc.messages}
        return JsonResponse({'errors': validation_errors}, status=400)

    user.set_password(values['password'])
    user.save()
    return JsonResponse({'user': _serialize_user(user)}, status=201)


@require_GET
def user_detail(request, user_id):
    error = _development_only_response()
    if error:
        return error

    User = get_user_model()
    try:
        user = User.objects.get(pk=user_id, is_superuser=False)
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found.'}, status=404)
    return JsonResponse({'user': _serialize_user(user)})
