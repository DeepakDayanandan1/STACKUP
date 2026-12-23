from django import forms
from .models import Book, Category

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    phone = forms.CharField(max_length=12, required=False)
    message = forms.CharField(widget=forms.Textarea)

class BookForm(forms.ModelForm):
    class Meta:
        model = Book
        fields = ["title", "author", "year", "description", "available", "category"]

class CategoryForm(forms.ModelForm):
    class Meta:
        model = Category
        fields = ["name"]