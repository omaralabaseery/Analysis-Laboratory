# Complete Beginner's Guide - Running Frontend & Backend Together

## Understanding the Basics

### What You Already Know (Frontend)
- **`ng serve`** = Starts the Angular development server
- This makes your website available at `http://localhost:4200`
- The frontend is what users see and interact with

### What's New (Backend)
- **Backend** = The server that handles data, authentication, and business logic
- **Django** = A Python framework (like Angular is for frontend, Django is for backend)
- **API** = How frontend and backend communicate
- The backend runs on `http://localhost:8000` and provides data to your frontend

---

## Step-by-Step Setup

### PART 1: Understanding What We Need

1. **Python** - The programming language for the backend (like how JavaScript is for frontend)
2. **Virtual Environment (venv)** - A separate folder that keeps backend packages organized (like `node_modules` for frontend)
3. **Django** - The framework we'll install (like Angular CLI)
4. **Database** - Where data is stored (we'll use SQLite for simplicity - it's just a file)

---

### PART 2: Setting Up Backend (Step by Step)

#### Step 1: Check if Python is Installed
```powershell
python --version
```
**What this does:** Checks if Python is installed on your computer.

**If it says "not found":**
- You need to install Python from https://www.python.org/downloads/
- During installation, check "Add Python to PATH"

#### Step 2: Create a Virtual Environment
```powershell
cd backend
python -m venv venv
```
**What this does:**
- `cd backend` = Go into the backend folder (like `cd frontend`)
- `python -m venv venv` = Create a folder called "venv" that will hold all backend packages
- Think of it like creating a separate `node_modules` folder, but for Python

**Why we need it:** Keeps backend packages separate from other Python projects on your computer.

#### Step 3: Activate the Virtual Environment
```powershell
.\venv\Scripts\Activate.ps1
```
**What this does:** 
- Activates the virtual environment
- You'll see `(venv)` appear at the start of your command line
- This means you're now "inside" the backend environment

**Think of it like:** Opening a specific workspace folder in your code editor.

#### Step 4: Install Backend Packages
```powershell
pip install -r requirements.txt
```
**What this does:**
- `pip` = Package manager for Python (like `npm` for Node.js)
- `install` = Install packages
- `-r requirements.txt` = Install all packages listed in requirements.txt file

**What's in requirements.txt?** 
- Django (the framework)
- Django REST Framework (for APIs)
- Other tools the backend needs

**This is like:** Running `npm install` in your frontend folder!

#### Step 5: Set Up the Database
```powershell
python manage.py makemigrations
python manage.py migrate
```
**What this does:**
- `makemigrations` = Creates instructions for setting up database tables
- `migrate` = Actually creates the database tables
- This creates a file called `db.sqlite3` in your backend folder

**Think of it like:** Creating the database structure (tables, columns) that your app needs.

#### Step 6: (Optional) Create Admin User
```powershell
python manage.py createsuperuser
```
**What this does:** Creates an admin account so you can log into Django admin panel at `http://localhost:8000/admin`

**You'll be asked for:**
- Username
- Email (optional)
- Password

#### Step 7: Start the Backend Server
```powershell
python manage.py runserver
```
**What this does:**
- Starts the Django development server
- You'll see: "Starting development server at http://127.0.0.1:8000/"
- **Keep this terminal window open!** (Just like you keep `ng serve` running)

---

### PART 3: Setting Up Frontend (You Know This Part!)

#### Step 1: Install Frontend Packages (if not done already)
```powershell
cd frontend
npm install
```
**What this does:** Installs all Angular packages (you probably already did this)

#### Step 2: Start Frontend Server
```powershell
npm start
```
**OR**
```powershell
ng serve
```
**What this does:** Starts Angular development server at `http://localhost:4200`

---

### PART 4: Running Both Together

You need **TWO terminal windows open at the same time:**

**Terminal 1 (Backend):**
```powershell
cd backend
.\venv\Scripts\Activate.ps1
python manage.py runserver
```
- Keep this running
- Shows: "Starting development server at http://127.0.0.1:8000/"

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm start
```
- Keep this running
- Shows: "Local: http://localhost:4200/"

**Then:**
- Open browser to `http://localhost:4200`
- Your frontend will automatically connect to backend at `http://localhost:8000`

---

## Common Questions

### Q: Why do I need two terminals?
**A:** Because you're running two separate servers:
- One for backend (Django)
- One for frontend (Angular)
- They need to run at the same time

### Q: What if I close a terminal?
**A:** The server in that terminal stops. Just restart it with the same commands.

### Q: What's the difference between `npm install` and `pip install`?
**A:** 
- `npm install` = Installs JavaScript/Node.js packages (for frontend)
- `pip install` = Installs Python packages (for backend)

### Q: What's a virtual environment?
**A:** It's like a separate folder that keeps your backend's Python packages organized and separate from other Python projects. Similar to how `node_modules` keeps frontend packages organized.

### Q: What's `manage.py`?
**A:** It's Django's command-line tool (like `ng` is for Angular). You use it to run Django commands like `runserver`, `migrate`, etc.

---

## Troubleshooting

### "Python not found"
- Install Python from https://www.python.org/downloads/
- Make sure to check "Add Python to PATH" during installation
- Restart your terminal after installing

### "Port 8000 already in use"
- Something else is using port 8000
- Change port: `python manage.py runserver 8001`

### "Port 4200 already in use"
- Angular will automatically try the next port (4201, 4202, etc.)
- Or close whatever is using port 4200

### "Module not found" errors
- Make sure virtual environment is activated (you see `(venv)` in terminal)
- Run `pip install -r requirements.txt` again

### Database errors
- Make sure you ran `python manage.py migrate`
- If using PostgreSQL and getting errors, we can switch to SQLite (simpler)

---

## Quick Reference

**Backend Commands:**
```powershell
cd backend                          # Go to backend folder
python -m venv venv                 # Create virtual environment (first time only)
.\venv\Scripts\Activate.ps1        # Activate virtual environment
pip install -r requirements.txt    # Install packages (first time only)
python manage.py migrate            # Set up database (first time only)
python manage.py runserver          # Start backend server
```

**Frontend Commands:**
```powershell
cd frontend                         # Go to frontend folder
npm install                         # Install packages (first time only)
npm start                           # Start frontend server
```

---

## Next Steps

Once both are running:
1. Open `http://localhost:4200` in your browser
2. Your frontend should connect to backend automatically
3. Test your features!

