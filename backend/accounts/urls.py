
from django.urls import path

from .views import (
    UserRegistrationView,
    AdministratorRegistrationView,
    UserProfileView,
    UserManagementView,
    UserRoleUpdateView,
)

urlpatterns = [
    path(
        "register/",
        UserRegistrationView.as_view(),
        name="register",
    ),
    path(
        "register-administrator/",
        AdministratorRegistrationView.as_view(),
        name="register-administrator",
    ),
    path(
        "profile/",
        UserProfileView.as_view(),
        name="profile",
    ),
    path(
        "users/",
        UserManagementView.as_view(),
        name="user-management",
    ),
    path(
        "users/<int:pk>/role/",
        UserRoleUpdateView.as_view(),
        name="user-role-update",
    ),
]
