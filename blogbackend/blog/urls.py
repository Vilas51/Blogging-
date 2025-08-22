from django.urls import path
from .views import BlogListCreateView, BlogDetailView, toggle_like, add_comment

urlpatterns = [
    path('blogs/', BlogListCreateView.as_view(), name='blog-list-create'),
    path('blogs/<str:pk>/', BlogDetailView.as_view(), name='blog-detail'),
    path('blogs/<str:pk>/like/', toggle_like, name='blog-like'),
    path('blogs/<str:pk>/comment/', add_comment, name='add-comment'),
]
