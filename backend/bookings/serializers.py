
from datetime import datetime

from django.utils import timezone
from rest_framework import serializers

from .models import Booking


class BookingSerializer(serializers.ModelSerializer):

    customer_name = serializers.CharField(
        source='customer.username',
        read_only=True
    )

    service_name = serializers.CharField(
        source='service.name',
        read_only=True
    )

    provider_name = serializers.CharField(
        source='provider.user.username',
        read_only=True
    )

    # Appointment date and time from the availability slot.
    date = serializers.DateField(
        source='availability.date',
        read_only=True
    )

    start_time = serializers.TimeField(
        source='availability.start_time',
        read_only=True
    )

    end_time = serializers.TimeField(
        source='availability.end_time',
        read_only=True
    )

    class Meta:
        model = Booking
        fields = [
            'id',
            'customer',
            'customer_name',
            'provider',
            'provider_name',
            'service',
            'service_name',
            'availability',
            'date',
            'start_time',
            'end_time',
            'address',
            'notes',
            'status',
            'created_at'
        ]

        read_only_fields = [
            'customer',
            'customer_name',
            'provider_name',
            'service_name',
            'date',
            'start_time',
            'end_time',
            'status',
            'created_at'
        ]

    def validate(self, attrs):
        provider = attrs['provider']
        service = attrs['service']
        availability = attrs['availability']

        if not service.is_active:
            raise serializers.ValidationError(
                "This service is currently inactive and cannot be booked."
            )

        if not provider.is_available:
            raise serializers.ValidationError(
                "This provider is currently unavailable."
            )

        if not provider.services.filter(id=service.id).exists():
            raise serializers.ValidationError(
                "This provider does not offer this service."
            )

        if availability.provider_id != provider.id:
            raise serializers.ValidationError(
                "This availability slot does not belong to this provider."
            )

        if not availability.is_available:
            raise serializers.ValidationError(
                "This time slot is unavailable."
            )

        # Reject past availability slots.
        slot_datetime = timezone.make_aware(
            datetime.combine(
                availability.date,
                availability.start_time
            )
        )

        if slot_datetime <= timezone.now():
            raise serializers.ValidationError(
                "You cannot book a past availability slot."
            )

        return attrs

    def create(self, validated_data):
        from django.db import transaction
        from providers.models import Availability

        with transaction.atomic():
            slot = Availability.objects.select_for_update().get(
                id=validated_data['availability'].id
            )

            if not slot.is_available:
                raise serializers.ValidationError(
                    "This slot has already been booked."
                )

            booking = Booking.objects.create(
                customer=self.context['request'].user,
                **validated_data
            )

            slot.is_available = False
            slot.save(update_fields=['is_available'])

            return booking
