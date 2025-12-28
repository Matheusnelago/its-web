from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import *


officer_router = DefaultRouter()
officer_router.register(r'officers', OfficerViewSet)

urlpatterns = [
    path('sse/violations/', sse_violations, name='sse_violations'),
    path('api/violations/', api_violations, name='api_violations'),
]
