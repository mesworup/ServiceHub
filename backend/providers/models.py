from django.db import models
from django.conf import settings

# Create your models here.
class ProviderProfile(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='provider_profile'
    )
    bio = models.TextField(blank=True)
    address = models.CharField(max_length=255)
    experience_years = models.PositiveIntegerField(default=0)
    services = models.ManyToManyField(
        'services.Service',
        related_name='providers'
    )
    is_available = models.BooleanField(default=True)
    
# each provider ko available appointment slots store garna
class Availability(models.Model):
    provider = models.ForeignKey(
        ProviderProfile,
        on_delete=models.CASCADE,
        related_name='availabilities'
    )
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return (
            f"{self.provider.user.username} - "
            f"{self.date} {self.start_time}"
        )

    class Meta:
        ordering = ['date', 'start_time']

    def __str__(self):
        return f"{self.provider.user.username} - {self.date} ({self.start_time} - {self.end_time})"