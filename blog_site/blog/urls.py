from django.urls import path, include
from rest_framework import routers
from .views import BlogViewSet, RegisterViewSet, UserViewSet

router = routers.DefaultRouter()
router.register(r"blogs", BlogViewSet, basename="blog")
router.register(r"register", RegisterViewSet, basename="register")
router.register(r"users", UserViewSet, basename="users")

urlpatterns = [
    path("", include(router.urls)),
]
