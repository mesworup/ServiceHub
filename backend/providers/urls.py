from django.urls import path
from .views import ProviderListView, AvailabilityListView

urlpatterns = [
    path('', ProviderListView.as_view(), name='providers'),
    path(
        '<int:provider_id>/availability/',
        AvailabilityListView.as_view(),
        name='provider-availability'
    ),
]