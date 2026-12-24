from rest_framework import serializers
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