from rest_framework.permissions import BasePermission, SAFE_METHODS


class CanAccessLearningResources(BasePermission):

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        if request.method in SAFE_METHODS:
            return True

        return request.user.role in [
            "PROJECT_OWNER",
            "ADMINISTRATOR",
            "TEACHER",
        ]

    def has_object_permission(self, request, view, obj):
        role = request.user.role

        if request.method in SAFE_METHODS:
            if role in ["PROJECT_OWNER", "ADMINISTRATOR"]:
                return True

            if role == "TEACHER":
                return (
                    obj.status == "PUBLISHED"
                    or obj.created_by_id == request.user.id
                )

            return obj.status == "PUBLISHED"

        if role in ["PROJECT_OWNER", "ADMINISTRATOR"]:
            return True

        return (
            role == "TEACHER"
            and obj.created_by_id == request.user.id
        )