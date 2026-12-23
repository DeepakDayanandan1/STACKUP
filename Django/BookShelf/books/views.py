from django.http import request
from django.shortcuts import get_object_or_404, render, redirect
from .forms import ContactForm, BookForm, CategoryForm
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

def contact(request):
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            name = form.cleaned_data["name"]
            print("New message from", name)
            return redirect("book_list")
    else:
        form = ContactForm()
    return render(request, "books/contact.html", {"form": form})

def book_create(request):
    if request.method == "POST":
        if request.POST.get("form_type") == "category":
            category_form = CategoryForm(request.POST)
            if category_form.is_valid():
                category_form.save()
                return redirect("book_create")
            form = BookForm()
        else:
            form = BookForm(request.POST)
            category_form = CategoryForm()
            if form.is_valid():
                book = form.save()
                return redirect("book_detail", book_id=book.id)
    else:
        form = BookForm()
        category_form = CategoryForm()

    return render(
        request,
        "books/book_form.html",
        {
            "form": form,
            "category_form": category_form,
            "heading": "Add a Book",
        },
    )

def category_create(request):
    if request.method == "POST":
        form = CategoryForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("book_list")
    else:
        form = CategoryForm()

    return render(
        request,
        "books/book_form.html",
        {"form": form, "heading": "Add a Category"},
    )