
from rest_framework import serializers
from django.utils import timezone
from .models import ProviderProfile, Availability


class ProviderSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    services = serializers.StringRelatedField(many=True)

    class Meta:
        model = ProviderProfile
        fields = [
            'id',
            'username',
            'bio',
            'address',
            'experience_years',
            'services',
            'is_available'
        ]


class AvailabilitySerializer(serializers.ModelSerializer):

    class Meta:
        model = Availability
        fields = '__all__'
        read_only_fields = ['provider', 'is_available']

    def validate(self, data):
        date = data.get(
            'date',
            getattr(self.instance, 'date', None)
        )

        start_time = data.get(
            'start_time',
            getattr(self.instance, 'start_time', None)
        )

        end_time = data.get(
            'end_time',
            getattr(self.instance, 'end_time', None)
        )

        if date and date < timezone.localdate():
            raise serializers.ValidationError(
                "Availability date cannot be in the past."
            )

        if start_time and end_time and start_time >= end_time:
            raise serializers.ValidationError(
                "End time must be later than start time."
            )

        # Prevent overlapping availability slots
        if self.instance:
            provider = self.instance.provider
        else:
            provider = self.context['request'].user.provider_profile

        overlapping_slots = Availability.objects.filter(
            provider=provider,
            date=date,
            start_time__lt=end_time,
            end_time__gt=start_time
        )

        # Exclude the current slot when editing it
        if self.instance:
            overlapping_slots = overlapping_slots.exclude(
                id=self.instance.id
            )

        if overlapping_slots.exists():
            raise serializers.ValidationError(
                "This availability slot overlaps with an existing slot."
            )

        return data
