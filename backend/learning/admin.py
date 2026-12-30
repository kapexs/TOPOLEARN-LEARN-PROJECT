
from django.contrib import admin

from .models import LearningResource


@admin.register(LearningResource)
class LearningResourceAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "module",
        "resource_type",
        "status",
        "created_by",
        "created_at",
    )

    list_filter = (
        "module",
        "resource_type",
        "status",
    )

    search_fields = (
        "title",
        "description",
        "content",
    )

    ordering = (
        "module",
        "order",
        "-created_at",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
