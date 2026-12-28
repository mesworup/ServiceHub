
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ServiceViewSet, AdminServiceViewSet

router = DefaultRouter()

# Register admin routes first
router.register(
    "admin",
    AdminServiceViewSet,
    basename="admin-service"
)

# Public service routes
router.register(
    "",
    ServiceViewSet,
    basename="service"
)

urlpatterns = [
    path("", include(router.urls)),
]
