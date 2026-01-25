# PowerShell script to set up backend using full Python path
# This works even if Python is not in PATH

Write-Host "Setting up Backend..." -ForegroundColor Green
Write-Host ""

# Define Python path
$pythonPath = "C:\Users\Micro systems\AppData\Local\Programs\Python\Python314\python.exe"

# Check if Python exists
if (-not (Test-Path $pythonPath)) {
    Write-Host "ERROR: Python not found at expected location!" -ForegroundColor Red
    Write-Host "Please check FIX_PYTHON_PATH.md for help" -ForegroundColor Yellow
    exit 1
}

Write-Host "Python found!" -ForegroundColor Green
& $pythonPath --version
Write-Host ""

# Navigate to backend
Set-Location backend

# Create virtual environment
Write-Host "Creating virtual environment..." -ForegroundColor Yellow
& $pythonPath -m venv venv

if (-not (Test-Path "venv\Scripts\Activate.ps1")) {
    Write-Host "ERROR: Failed to create virtual environment!" -ForegroundColor Red
    exit 1
}

Write-Host "Virtual environment created!" -ForegroundColor Green
Write-Host ""

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1

# Install packages
Write-Host "Installing packages (this may take a few minutes)..." -ForegroundColor Yellow
& .\venv\Scripts\python.exe -m pip install --upgrade pip
& .\venv\Scripts\python.exe -m pip install -r requirements.txt

Write-Host ""
Write-Host "Packages installed!" -ForegroundColor Green
Write-Host ""

# Run migrations
Write-Host "Setting up database..." -ForegroundColor Yellow
& .\venv\Scripts\python.exe manage.py makemigrations
& .\venv\Scripts\python.exe manage.py migrate

Write-Host ""
Write-Host "Database setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Backend setup complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the backend server, run:" -ForegroundColor Yellow
Write-Host "  cd backend" -ForegroundColor White
Write-Host "  .\venv\Scripts\Activate.ps1" -ForegroundColor White
Write-Host "  .\venv\Scripts\python.exe manage.py runserver" -ForegroundColor White
Write-Host ""
Write-Host "Or use the full path:" -ForegroundColor Yellow
Write-Host "  .\venv\Scripts\python.exe manage.py runserver" -ForegroundColor White
Write-Host ""

