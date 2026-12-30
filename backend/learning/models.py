
from django.conf import settings
from django.db import models


class LearningResource(models.Model):

    class Module(models.TextChoices):
        OBSERVATION = "OBSERVATION", "Map Observation"
        MEASUREMENT = "MEASUREMENT", "Map Measurement"
        INTERPRETATION = "INTERPRETATION", "Map Interpretation"
        INFERENCE = "INFERENCE", "Map Inference"

    class ResourceType(models.TextChoices):
        LESSON = "LESSON", "Lesson"
        DOCUMENT = "DOCUMENT", "Document"
        IMAGE = "IMAGE", "Image"
        VIDEO = "VIDEO", "Video"
        MAP_EXTRACT = "MAP_EXTRACT", "Map Extract"
        LINK = "LINK", "External Link"

    class Status(models.TextChoices):
        DRAFT = "DRAFT", "Draft"
        PUBLISHED = "PUBLISHED", "Published"

    title = models.CharField(max_length=200)

    description = models.TextField(blank=True)

    module = models.CharField(
        max_length=20,
        choices=Module.choices,
    )

    resource_type = models.CharField(
        max_length=20,
        choices=ResourceType.choices,
        default=ResourceType.LESSON,
    )

    content = models.TextField(blank=True)

    file = models.FileField(
        upload_to="learning/resources/",
        blank=True,
        null=True,
    )

    external_url = models.URLField(blank=True)

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="learning_resources",
    )

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.DRAFT,
    )

    order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["module", "order", "-created_at"]
        verbose_name = "Learning Resource"
        verbose_name_plural = "Learning Resources"

    def __str__(self):
        return self.title
