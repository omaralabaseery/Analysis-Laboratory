# Setup and Run Guide

This guide will help you run both the backend (Django) and frontend (Angular) servers together.

## Prerequisites

1. **Python 3.8+** installed
2. **Node.js and npm** installed
3. **PostgreSQL** installed (or use SQLite for development - see option below)

## Quick Start

### Option 1: Using PostgreSQL (Recommended for Production-like Setup)

1. **Setup Backend:**
   ```powershell
   # Navigate to backend directory
   cd backend
   
   # Create virtual environment (if not already created)
   python -m venv venv
   
   # Activate virtual environment
   .\venv\Scripts\Activate.ps1
   
   # Install dependencies
   pip install -r requirements.txt
   
   # Run migrations
   python manage.py makemigrations
   python manage.py migrate
   
   # Create superuser (optional, for admin access)
   python manage.py createsuperuser
   
   # Run backend server (runs on http://localhost:8000)
   python manage.py runserver
   ```

2. **Setup Frontend (in a new terminal):**
   ```powershell
   # Navigate to frontend directory
   cd frontend
   
   # Install dependencies (first time only)
   npm install
   
   # Run frontend server (runs on http://localhost:4200)
   npm start
   ```

### Option 2: Using SQLite (Easier for Quick Testing)

If you don't have PostgreSQL set up, you can temporarily use SQLite:

1. Edit `backend/poultry_labs/settings.py` and change the DATABASES section to:
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.sqlite3',
           'NAME': BASE_DIR / 'db.sqlite3',
       }
   }
   ```

2. Then follow the backend setup steps above (skip PostgreSQL setup).

## Running Both Servers

### Method 1: Two Separate Terminals (Recommended)

**Terminal 1 - Backend:**
```powershell
cd backend
.\venv\Scripts\Activate.ps1  # If using virtual environment
python manage.py runserver
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm start
```

### Method 2: Using the PowerShell Script

Run the provided `start-dev.ps1` script:
```powershell
.\start-dev.ps1
```

This will start both servers in separate PowerShell windows.

## Access Points

- **Frontend:** http://localhost:4200
- **Backend API:** http://localhost:8000
- **Django Admin:** http://localhost:8000/admin (if superuser created)

## Troubleshooting

### Backend Issues

- **Database connection error:** Make sure PostgreSQL is running, or switch to SQLite
- **Module not found:** Activate your virtual environment and ensure dependencies are installed
- **Port 8000 already in use:** Change port with `python manage.py runserver 8001`

### Frontend Issues

- **Port 4200 already in use:** Angular CLI will automatically try the next available port
- **npm install fails:** Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

### CORS Issues

If you see CORS errors, make sure:
- Backend is running on port 8000
- Frontend is running on port 4200
- CORS settings in `backend/poultry_labs/settings.py` include your frontend URL

## Next Steps

1. Access the frontend at http://localhost:4200
2. The frontend will make API calls to http://localhost:8000/api/
3. Test authentication and other features

