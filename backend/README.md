# WETP Django Backend

This directory contains a minimal Django REST backend for the WETP frontend.

Features:
- SQLite database by default
- `accounts` app with `Profile` model storing fields used by `SafetyLogin`:
  - `name`, `iitkEmail`, `rollNo`, `sex`, `programme`, `department`
- API endpoints:
  - `POST /api/register/` - register user and profile (returns auth token)
  - `POST /api/login/` - login with `iitkEmail` and `password` (returns auth token)

Quick setup (Windows PowerShell):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd backend
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Frontend integration:
- Send login POST to `http://127.0.0.1:8000/api/login/` with JSON `{ "iitkEmail": "...", "password": "..." }`
- On success the response contains `token` and `user` fields.
