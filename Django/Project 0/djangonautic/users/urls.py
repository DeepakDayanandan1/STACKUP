from django.urls import path

from . import views


urlpatterns = [
    path('', views.user_list, name='users-list'),
    path('<int:user_id>/', views.user_detail, name='users-detail'),
]
