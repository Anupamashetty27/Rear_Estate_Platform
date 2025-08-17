from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_TYPES = [
        ('admin', 'Admin'),
        ('agent', 'Agent'),
        ('buyer', 'Buyer'),
    ]
    
    user_type = models.CharField(max_length=10, choices=USER_TYPES, default='buyer')
    phone = models.CharField(max_length=15, blank=True)
    
    def __str__(self):
        return self.username