import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend_django.settings")
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

USERNAME = os.environ.get("DJANGO_SUPERUSER_USERNAME", "admin")
EMAIL = os.environ.get("DJANGO_SUPERUSER_EMAIL", "admin@example.com")
PASSWORD = os.environ.get("DJANGO_SUPERUSER_PASSWORD", "adminpass123")

if User.objects.filter(username=USERNAME).exists():
    print(f"Superuser {USERNAME} already exists")
else:
    User.objects.create_superuser(USERNAME, EMAIL, PASSWORD)
    print(f"Created superuser: {USERNAME} / {EMAIL}")
