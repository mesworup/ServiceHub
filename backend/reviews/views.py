from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny

from .models import Review
from .serializers import ReviewSerializer, PublicReviewSerializer


class ReviewCreateView(generics.CreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]
    queryset = Review.objects.all()

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class ReviewListView(generics.ListAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Review.objects.filter(
            customer=self.request.user
        ).order_by('-created_at')


class PublicReviewListView(generics.ListAPIView):
    serializer_class = PublicReviewSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Review.objects.select_related('booking').all()

        service_id = self.request.query_params.get('service')

        if service_id:
            queryset = queryset.filter(
                booking__service_id=service_id
            )

        return queryset.order_by('-created_at')