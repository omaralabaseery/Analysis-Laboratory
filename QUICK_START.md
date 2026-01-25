# Quick Start Guide - Run Backend & Frontend

Follow these steps to get both servers running:

## Step 1: Setup Backend (Django)

Open a PowerShell terminal and run:

```powershell
# Navigate to backend
cd backend

# Try these Python commands (one should work):
# Option A:
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Option B (if python doesn't work):
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Option C (if you have python3):
python3 -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# After activating venv and installing packages, run migrations:
python manage.py makemigrations
python manage.py migrate

# (Optional) Create admin user:
python manage.py createsuperuser

# Start backend server:
python manage.py runserver
```

The backend will run on **http://localhost:8000**

## Step 2: Setup Frontend (Angular)

Open a **NEW** PowerShell terminal and run:

```powershell
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Start frontend server
npm start
```

The frontend will run on **http://localhost:4200**

## Step 3: Access the Application

- Open your browser and go to: **http://localhost:4200**
- The frontend will automatically connect to the backend API at **http://localhost:8000**

## Quick Method: Use the Script

Alternatively, you can use the provided PowerShell script:

```powershell
.\start-dev.ps1
```

This will open both servers in separate windows automatically.

## Troubleshooting

### Python not found?
- Try `py` instead of `python`
- Or install Python from https://www.python.org/

### Database errors?
- Make sure PostgreSQL is installed and running
- Or temporarily switch to SQLite (see SETUP_GUIDE.md)

### Port already in use?
- Backend: Change port with `python manage.py runserver 8001`
- Frontend: Angular will automatically use the next available port

### CORS errors?
- Make sure backend is running on port 8000
- Make sure frontend is running on port 4200
- Check that CORS settings in `backend/poultry_labs/settings.py` are correct

