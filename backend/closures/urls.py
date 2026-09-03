from django.urls import path

from .views import ClosureDetail, ClosureListCreate

urlpatterns = [
    path("closures/", ClosureListCreate.as_view(), name="closure-list-create"),
    path("closures/<str:closure_id>/", ClosureDetail.as_view(), name="closure-detail"),
]
