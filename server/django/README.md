Django backend (minimal)

Run locally (Windows PowerShell):

```powershell
cd server/django
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8002

Create an admin user to manage classes, teachers and timetable:

```powershell
python manage.py createsuperuser
```

After that open the admin at http://127.0.0.1:8002/admin/ and add Teachers, Courses and Timetable entries.
```

Available endpoints:
- `GET /api/classes/`
- `GET /api/teachers/`
- `GET /api/opportunities/`
- `POST /api/contact/` (JSON `{name,email,message}`)

This is a minimal scaffold intended for demo and local development. Replace with real models and persistence as needed.
