FastAPI backend (minimal)

Run locally:

```powershell
cd server/fastapi
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

Available endpoints:
- `GET /api/classes`
- `GET /api/teachers`
- `GET /api/opportunities`
- `POST /api/contact` (JSON: `{name,email,message}`)

Use this backend for light-weight API development or as a proxy for the frontend.
