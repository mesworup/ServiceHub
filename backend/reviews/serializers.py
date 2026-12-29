from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):

    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ['customer']

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError(
                "Rating must be between 1 and 5."
            )
        return value

    def validate_booking(self, booking):
        request = self.context.get('request')

        if booking.customer != request.user:
            raise serializers.ValidationError(
                "You can only review your own bookings."
            )

        if booking.status != 'completed':
            raise serializers.ValidationError(
                "You can only review completed bookings."
            )

        if Review.objects.filter(booking=booking).exists():
            raise serializers.ValidationError(
                "This booking has already been reviewed."
            )

        return booking


class PublicReviewSerializer(serializers.ModelSerializer):
    service = serializers.IntegerField(
        source='booking.service_id',
        read_only=True
    )

    class Meta:
        model = Review
        fields = [
            'id',
            'booking',
            'service',
            'rating',
            'comment',
            'created_at'
        ]