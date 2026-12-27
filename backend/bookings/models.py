
from django.db import models
from django.db.models import Q
from django.conf import settings
from providers.models import ProviderProfile, Availability
from services.models import Service


class Booking(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
        ('rejected', 'Rejected'),
    ]

    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    provider = models.ForeignKey(
        ProviderProfile,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    service = models.ForeignKey(
        Service,
        on_delete=models.PROTECT,
        related_name='bookings'
    )

    availability = models.ForeignKey(
        Availability,
        on_delete=models.PROTECT,
        related_name='bookings'
    )

    address = models.CharField(max_length=255)
    notes = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['availability'],
                condition=Q(
                    status__in=['pending', 'confirmed', 'completed']
                ),
                name='unique_active_booking_per_slot'
            )
        ]

    def __str__(self):
        return f"Booking #{self.id} - {self.customer.username}"
