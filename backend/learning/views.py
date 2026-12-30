
from django.db.models import Q
from rest_framework import viewsets

from .models import LearningResource
from .serializers import LearningResourceSerializer
from .permissions import CanAccessLearningResources


class LearningResourceViewSet(viewsets.ModelViewSet):

    serializer_class = LearningResourceSerializer
    permission_classes = [CanAccessLearningResources]

    def get_queryset(self):
        user = self.request.user

        queryset = LearningResource.objects.select_related(
            "created_by"
        )

        if user.role in ["PROJECT_OWNER", "ADMINISTRATOR"]:
            return queryset

        if user.role == "TEACHER":
            return queryset.filter(
                Q(status=LearningResource.Status.PUBLISHED)
                | Q(created_by=user)
            ).distinct()

        if user.role == "STUDENT":
            return queryset.filter(
                status=LearningResource.Status.PUBLISHED
            )

        return queryset.none()

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
