from django.urls import path
from .views import (
    ReviewCreateView,
    ReviewListView,
    PublicReviewListView
)

urlpatterns = [
    path('', ReviewCreateView.as_view(), name='create-review'),
    path('all/', ReviewListView.as_view(), name='list-reviews'),
    path('public/', PublicReviewListView.as_view(), name='public-reviews'),
]