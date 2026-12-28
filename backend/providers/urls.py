from django.urls import path
from .views import (
    ProviderListView,
    AvailabilityListView,
    MyAvailabilityView,
    ManageAvailabilityView
)

urlpatterns = [
    # Public endpoints
    path('', ProviderListView.as_view(), name='providers'),

    path(
        '<int:provider_id>/availability/',
        AvailabilityListView.as_view(),
        name='provider-availability'
    ),

    # Provider management endpoints
    path(
        'my/availability/',
        MyAvailabilityView.as_view(),
        name='my-availability'
    ),

    path(
        'my/availability/<int:pk>/',
        ManageAvailabilityView.as_view(),
        name='manage-availability'
    ),
]