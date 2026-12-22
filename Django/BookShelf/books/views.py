from django.shortcuts import render
from django.http import Http404

BOOKS = [
 {"id": 1, "title": "Wings of Fire", "author": "A. P. J. Abdul Kalam", "year": 1999},
 {"id": 2, "title": "The Guide", "author": "R. K. Narayan", "year": 1958},
 {"id": 3, "title": "Godan", "author": "Munshi Premchand", "year": 1936},
 {"id": 4, "title": "The White Tiger", "author": "Aravind Adiga", "year": 2008},
]

def book_list(request):
   return render(request, "books/book_list.html", {"books": BOOKS})

def book_detail(request, book_id):
    for book in BOOKS:
        if book["id"] == book_id:
            return render(request, "books/book_detail.html", {"book": book})
    raise Http404("Book not found")

def about(request):
    return render(request, "books/about.html")