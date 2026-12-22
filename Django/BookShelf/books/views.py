from django.shortcuts import get_object_or_404, render

from .models import Book

def book_list(request):
    books = Book.objects.order_by("title")
    query = request.GET.get("q")
    if query:
        books = books.filter(title__icontains=query)
    return render(request, "books/book_list.html", {"books": books})

def book_detail(request, book_id):
    book = get_object_or_404(Book, id=book_id)
    return render(request, "books/book_detail.html", {"book": book})

def about(request):
    return render(request, "books/about.html")

def available_books(request):
    books = Book.objects.filter(available=True).order_by("-year")
    return render(request, "books/book_list.html", {"books": books})