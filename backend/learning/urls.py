
from rest_framework.routers import DefaultRouter

from .views import LearningResourceViewSet


router = DefaultRouter()

router.register(
    "resources",
    LearningResourceViewSet,
    basename="learning-resource",
)

urlpatterns = router.urls
