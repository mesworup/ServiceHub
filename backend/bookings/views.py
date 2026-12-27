from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db import transaction
from .models import Booking
from .serializers import BookingSerializer
from providers.models import Availability


# Create your views here.

class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

class MyBookingsView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Booking.objects.filter(
            customer=self.request.user
        ).select_related(
            'service',
            'provider',
            'availability'
        )
        

class ProviderBookingsView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            provider__user=self.request.user
        ).select_related(
            'customer',
            'service',
            'provider',
            'provider__user',
            'availability'
        )


class CancelBookingView(APIView):
    permission_classes = [IsAuthenticated]
    def patch(self, request, pk):
        with transaction.atomic():
            booking = Booking.objects.select_for_update().filter(
                pk=pk,
                customer=request.user
            ).first()
            if booking is None:
                return Response(
                    {"error": "Booking not found."},
                    status=status.HTTP_404_NOT_FOUND
                )
            if booking.status not in ['pending', 'confirmed']:
                return Response(
                    {"error": "This booking cannot be cancelled."},
                    status=status.HTTP_400_BAD_REQUEST
                )
            slot = Availability.objects.select_for_update().get(
                pk=booking.availability_id
            )
            booking.status = 'cancelled'
            booking.save(update_fields=['status'])
            slot.is_available = True
            slot.save(update_fields=['is_available'])
        return Response(
            {"message": "Booking cancelled successfully."},
            status=status.HTTP_200_OK
        )