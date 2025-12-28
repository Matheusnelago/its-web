from rest_framework import serializers
from ..models import *


class OfficerSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficerManagement
        fields = ('name', 'code', 'badge','role', 'action', 'date', 'active')
