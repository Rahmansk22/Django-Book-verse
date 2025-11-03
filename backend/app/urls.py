from django.urls import path
from . import views

urlpatterns = [
   
    path("books/", views.BookListCreateView.as_view(), name="book-list-create"),
    path("books/<int:pk>/", views.BookDetailView.as_view(), name="book-detail"),
    path("reviews/", views.ReviewListCreateView.as_view(), name="review-list-create"),
    path("reviews/<int:pk>/", views.ReviewDetailView.as_view(), name="review-detail"),
]

