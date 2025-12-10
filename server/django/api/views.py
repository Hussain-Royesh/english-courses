from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

from .models import Course, Teacher


def classes(request):
    qs = Course.objects.all()
    data = []
    for c in qs:
        data.append(
            {
                "id": c.id,
                "title": c.title,
                "level": c.level,
                "schedule": c.schedule,
                "desc": c.desc,
                "teachers": list(c.teachers.values("id", "name")),
            }
        )
    return JsonResponse(data, safe=False)


def teachers(request):
    qs = Teacher.objects.all().values("id", "name", "subjects", "bio")
    return JsonResponse(list(qs), safe=False)


def opportunities(request):
    # For now return a small static list; consider adding an Opportunity model later.
    SAMPLE_OPPORTUNITIES = [
        {
            "id": 1,
            "title": "Teaching Assistant (Part-time)",
            "location": "Remote / On-site",
            "desc": "Support lead teachers in classes, prepare materials, and give feedback to students.",
        },
    ]
    return JsonResponse(SAMPLE_OPPORTUNITIES, safe=False)


@csrf_exempt
def contact(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=405)
    try:
        payload = json.loads(request.body.decode("utf-8"))
    except Exception:
        return JsonResponse({"error": "Invalid JSON"}, status=400)
    # Here you would persist or send email. We'll just return what we received.
    return JsonResponse({"status": "ok", "received": payload})
