from django.contrib import admin

from .models import Book, Category


admin.site.register(Category)


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "year", "available", "category")
    list_filter = ("available", "category")
    search_fields = ("title", "author")
