
from django.utils import timezone

from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated, BasePermission
from rest_framework.exceptions import PermissionDenied

from .models import ProviderProfile, Availability
from .serializers import ProviderSerializer, AvailabilitySerializer


class IsProvider(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == 'provider'
        )


class ProviderListView(generics.ListAPIView):
    queryset = ProviderProfile.objects.filter(is_available=True)
    serializer_class = ProviderSerializer
    permission_classes = [AllowAny]


# Public endpoint: customers only see future available slots.
class AvailabilityListView(generics.ListAPIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        now = timezone.localtime()

        return Availability.objects.filter(
            provider_id=self.kwargs['provider_id'],
            is_available=True,
            date__gte=timezone.localdate()
        ).exclude(
            date=timezone.localdate(),
            start_time__lte=now.time()
        )


# Provider endpoint: view and create own availability.
class MyAvailabilityView(generics.ListCreateAPIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [IsAuthenticated, IsProvider]

    def get_queryset(self):
        return Availability.objects.filter(
            provider__user=self.request.user
        )

    def perform_create(self, serializer):
        provider = ProviderProfile.objects.get(user=self.request.user)
        serializer.save(provider=provider)


# Provider endpoint: update or delete own availability.
class ManageAvailabilityView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AvailabilitySerializer
    permission_classes = [IsAuthenticated, IsProvider]

    def get_queryset(self):
        return Availability.objects.filter(
            provider__user=self.request.user
        )

    def perform_update(self, serializer):
        if not self.get_object().is_available:
            raise PermissionDenied(
                "Booked availability cannot be edited."
            )
        serializer.save()

    def perform_destroy(self, instance):
        if not instance.is_available:
            raise PermissionDenied(
                "Booked availability cannot be deleted."
            )
        instance.delete()
