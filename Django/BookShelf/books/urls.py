from django.urls import path
from . import views

urlpatterns = [
    path("", views.book_list, name="book_list"),
    path("<int:book_id>/", views.book_detail, name="book_detail"),
    path("about/", views.about, name="about"),
    path("available/", views.available_books, name="available_books"),
    path("contact/", views.contact, name="contact"),
    path("add/", views.book_create, name="book_create"),
]
