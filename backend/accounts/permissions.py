
from rest_framework.permissions import BasePermission


class IsProjectOwner(BasePermission):
    message = "Only the Project Owner can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "PROJECT_OWNER"
        )


class IsAdministrator(BasePermission):
    message = "Only Administrators can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "ADMINISTRATOR"
        )


class IsTeacher(BasePermission):
    message = "Only Teachers can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "TEACHER"
        )


class IsStudent(BasePermission):
    message = "Only Students can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "STUDENT"
        )


class IsProjectOwnerOrAdministrator(BasePermission):
    message = "Only the Project Owner or an Administrator can access this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role in [
                "PROJECT_OWNER",
                "ADMINISTRATOR",
            ]
        )


class IsTeacherOrAbove(BasePermission):
    message = "This resource requires Teacher-level access or higher."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role in [
                "PROJECT_OWNER",
                "ADMINISTRATOR",
                "TEACHER",
            ]
        )
