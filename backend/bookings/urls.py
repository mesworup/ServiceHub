from django.urls import path
from .views import (
    BookingCreateView,
    MyBookingsView,
    CancelBookingView
)
urlpatterns = [
    path('', BookingCreateView.as_view(), name='create-booking'),
    path('my/', MyBookingsView.as_view(), name='my-bookings'),
    path(
        '<int:pk>/cancel/',
        CancelBookingView.as_view(),
        name='cancel-booking'
    ),
]