
from datetime import datetime

from django.db import transaction
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, BasePermission
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Booking
from .serializers import BookingSerializer
from providers.models import Availability


class IsCustomer(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == 'customer'
        )


class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated, IsCustomer]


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


class ProviderBookingActionView(APIView):
    permission_classes = [IsAuthenticated]

    action = None
    allowed_status = None
    new_status = None
    success_message = None

    def patch(self, request, pk):
        with transaction.atomic():
            booking = Booking.objects.select_for_update().filter(
                pk=pk,
                provider__user=request.user
            ).first()

            if booking is None:
                return Response(
                    {"error": "Booking not found."},
                    status=status.HTTP_404_NOT_FOUND
                )

            if booking.status != self.allowed_status:
                return Response(
                    {
                        "error": (
                            f"Cannot {self.action} a booking "
                            f"with status '{booking.status}'."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Prevent completing a booking before its scheduled time.
            if self.new_status == 'completed':
                availability = booking.availability

                slot_datetime = timezone.make_aware(
                    datetime.combine(
                        availability.date,
                        availability.start_time
                    )
                )

                if timezone.now() < slot_datetime:
                    return Response(
                        {
                            "error": (
                                "This booking cannot be marked as completed "
                                "before its scheduled date and time."
                            )
                        },
                        status=status.HTTP_400_BAD_REQUEST
                    )

            if self.new_status == 'rejected':
                slot = Availability.objects.select_for_update().get(
                    pk=booking.availability_id
                )
                slot.is_available = True
                slot.save(update_fields=['is_available'])

            booking.status = self.new_status
            booking.save(update_fields=['status'])

        return Response(
            {
                "message": self.success_message,
                "booking_id": booking.id,
                "status": booking.status
            },
            status=status.HTTP_200_OK
        )


class AcceptBookingView(ProviderBookingActionView):
    action = 'accept'
    allowed_status = 'pending'
    new_status = 'confirmed'
    success_message = 'Booking accepted successfully.'


class RejectBookingView(ProviderBookingActionView):
    action = 'reject'
    allowed_status = 'pending'
    new_status = 'rejected'
    success_message = 'Booking rejected successfully.'


class CompleteBookingView(ProviderBookingActionView):
    action = 'complete'
    allowed_status = 'confirmed'
    new_status = 'completed'
    success_message = 'Booking completed successfully.'


class IsAdminUser(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == "admin"
        )


class AdminBookingListView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get_queryset(self):
        queryset = Booking.objects.select_related(
            'customer',
            'provider',
            'provider__user',
            'service',
            'availability'
        ).order_by('-created_at')

        booking_status = self.request.query_params.get('status')

        if booking_status:
            queryset = queryset.filter(status=booking_status)

        return queryset
