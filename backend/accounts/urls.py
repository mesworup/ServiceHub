from django.urls import path
from .views import RegisterView, AdminDashboardView
from .views import (
    RegisterView,
    AdminDashboardView,
    AdminUserListView,
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path(
        "admin/dashboard/",
        AdminDashboardView.as_view(),
        name="admin-dashboard"
    ),
    path(
        "admin/users/",
        AdminUserListView.as_view(),
        name="admin-users"
    ),
]
