from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import ProviderProfile, Availability
from .serializers import (
    ProviderSerializer,
    AvailabilitySerializer
)

# Create your views here.

class ProviderListView(generics.ListAPIView):
    queryset = ProviderProfile.objects.filter(
        is_available=True
    )
    serializer_class = ProviderSerializer
    permission_classes = [AllowAny]

class AvailabilityListView(generics.ListAPIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [AllowAny]
    def get_queryset(self):
        return Availability.objects.filter(
            provider_id=self.kwargs['provider_id'],
            is_available=True
        )
