from django.contrib import admin
from .models import ProviderProfile, Availability
# Register your models here.

admin.site.register(ProviderProfile)
admin.site.register(Availability)