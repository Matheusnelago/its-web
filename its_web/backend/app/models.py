import datetime
from django.db import models
from django.utils import timezone
import uuid
# Create your models here.
class TicketManagement(models.Model):
    pass

class OfficerManagement(models.Model):
    name = models.CharField(max_length=200)
    code = models.CharField(blank=True)
    badge = models.CharField(max_length=10, unique=True, null=True)
    role = models.CharField(max_length=20)
    action = models.CharField(max_length=50)
    active = models.BooleanField(default=True)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.name
    def account_created(self):
        return self.date >= timezone.now() - datetime.timedelta(days=1)


    def save(self, *args, **kwargs):
        if self.active:
            self.active = True

        if not self.code:
            self.code = str(uuid.uuid4()).replace('-','').upper()
            super().save(*args, **kwargs)



