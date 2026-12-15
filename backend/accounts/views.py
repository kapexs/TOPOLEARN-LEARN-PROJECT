
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import User
from .serializers import (
    UserRegistrationSerializer,
    AdministratorRegistrationSerializer,
    UserProfileSerializer,
    UserRoleUpdateSerializer,
)
from .permissions import (
    IsProjectOwner,
    IsProjectOwnerOrAdministrator,
)


class UserRegistrationView(generics.CreateAPIView):
    serializer_class = UserRegistrationSerializer
    permission_classes = [AllowAny]


class AdministratorRegistrationView(generics.CreateAPIView):
    serializer_class = AdministratorRegistrationSerializer
    permission_classes = [IsAuthenticated, IsProjectOwner]


class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserProfileSerializer(request.user)

        return Response({
            "success": True,
            "user": serializer.data,
        })


class UserManagementView(generics.ListAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsProjectOwnerOrAdministrator]

    def get_queryset(self):
        return User.objects.all().order_by("id")

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)

        return Response({
            "success": True,
            "total_users": queryset.count(),
            "users": serializer.data,
        })



class UserRoleUpdateView(generics.UpdateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRoleUpdateSerializer
    permission_classes = [IsAuthenticated, IsProjectOwner]

    http_method_names = ["patch", "options", "head"]

    def get_queryset(self):
        return User.objects.exclude(
            role=User.Role.PROJECT_OWNER
        ).exclude(
            id=self.request.user.id
        )
