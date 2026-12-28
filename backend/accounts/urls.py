from django.urls import path
from .views import RegisterView, AdminDashboardView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path(
        "admin/dashboard/",
        AdminDashboardView.as_view(),
        name="admin-dashboard"
    ),
]
