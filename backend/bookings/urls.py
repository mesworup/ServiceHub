from django.urls import path
from .views import (
    BookingCreateView,
    MyBookingsView,
    CancelBookingView,
    ProviderBookingsView,
    AcceptBookingView,
    RejectBookingView,
    CompleteBookingView
)
from .views import (
    BookingCreateView,
    MyBookingsView,
    CancelBookingView,
    ProviderBookingsView,
    AcceptBookingView,
    RejectBookingView,
    CompleteBookingView,
    AdminBookingListView,
)


urlpatterns = [
    path('', BookingCreateView.as_view(), name='create-booking'),
    path('my/', MyBookingsView.as_view(), name='my-bookings'),
    path(
        '<int:pk>/cancel/',
        CancelBookingView.as_view(),
        name='cancel-booking'
    ),
    
    path(
    'provider/my/',
    ProviderBookingsView.as_view(),
    name='provider-bookings'
    ),
    
    path(
    '<int:pk>/accept/',
    AcceptBookingView.as_view(),
    name='accept-booking'
    ),
    
    path(
        '<int:pk>/reject/',
        RejectBookingView.as_view(),
        name='reject-booking'
    ),
    
    path(
        '<int:pk>/complete/',
        CompleteBookingView.as_view(),
        name='complete-booking'
    ),
    path(
        'admin/all/',
        AdminBookingListView.as_view(),
        name='admin-bookings'
    ),
    
]