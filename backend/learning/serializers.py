
from rest_framework import serializers

from .models import LearningResource


class LearningResourceSerializer(serializers.ModelSerializer):

    created_by_username = serializers.CharField(
        source="created_by.username",
        read_only=True,
    )

    module_display = serializers.CharField(
        source="get_module_display",
        read_only=True,
    )

    resource_type_display = serializers.CharField(
        source="get_resource_type_display",
        read_only=True,
    )

    status_display = serializers.CharField(
        source="get_status_display",
        read_only=True,
    )

    class Meta:
        model = LearningResource

        fields = [
            "id",
            "title",
            "description",
            "module",
            "module_display",
            "resource_type",
            "resource_type_display",
            "content",
            "file",
            "external_url",
            "created_by",
            "created_by_username",
            "status",
            "status_display",
            "order",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_by",
            "created_by_username",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        resource_type = attrs.get(
            "resource_type",
            getattr(self.instance, "resource_type", None),
        )

        external_url = attrs.get(
            "external_url",
            getattr(self.instance, "external_url", ""),
        )

        if resource_type == LearningResource.ResourceType.LINK:
            if not external_url:
                raise serializers.ValidationError({
                    "external_url": "An external URL is required for link resources."
                })

        return attrs
