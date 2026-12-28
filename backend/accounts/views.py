
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated, BasePermission
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import AdminUserSerializer

from .models import User
from .serializers import (
    RegisterSerializer,
    CustomTokenObtainPairSerializer
)

from services.models import Service
from providers.models import ProviderProfile
from bookings.models import Booking


class IsAdminUser(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == "admin"
        )


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class AdminDashboardView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request):
        data = {
            "total_users": User.objects.count(),
            "total_customers": User.objects.filter(
                role="customer"
            ).count(),
            "total_providers": ProviderProfile.objects.count(),
            "total_services": Service.objects.count(),
            "active_services": Service.objects.filter(
                is_active=True
            ).count(),
            "total_bookings": Booking.objects.count(),
            "pending_bookings": Booking.objects.filter(
                status="pending"
            ).count(),
            "confirmed_bookings": Booking.objects.filter(
                status="confirmed"
            ).count(),
            "completed_bookings": Booking.objects.filter(
                status="completed"
            ).count(),
            "rejected_bookings": Booking.objects.filter(
                status="rejected"
            ).count(),
        }

        return Response(data)


class AdminUserListView(generics.ListAPIView):
    serializer_class = AdminUserSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]

    queryset = User.objects.all().order_by('-date_joined')
