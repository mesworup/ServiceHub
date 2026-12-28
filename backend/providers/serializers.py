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


# prevents invalid dates and time ranges. 
# It also prevents clients from assigning availability to another provider or
# manually changing the booking status.

class AvailabilitySerializer(serializers.ModelSerializer):

    class Meta:
        model = Availability
        fields = '__all__'
        read_only_fields = ['provider', 'is_available']

    def validate(self, data):
        date = data.get('date', getattr(self.instance, 'date', None))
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

        return data