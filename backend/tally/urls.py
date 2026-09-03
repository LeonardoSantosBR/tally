from django.urls import include, path

from closures.views import health

urlpatterns = [
    path("api/health/", health, name="health"),
    path("api/", include("closures.urls")),
]
