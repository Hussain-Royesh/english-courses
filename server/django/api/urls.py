from django.urls import path
from . import views

urlpatterns = [
    path("classes/", views.classes),
    path("teachers/", views.teachers),
    path("opportunities/", views.opportunities),
    path("contact/", views.contact),
]
