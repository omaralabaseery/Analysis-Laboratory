# 🚀 START HERE - Complete Setup Guide

## 📋 What You Need to Know

You're used to running `ng serve` for frontend. Now you need to run **TWO** servers:
1. **Backend server** (Django) - provides data and APIs
2. **Frontend server** (Angular) - the website you see

Think of it like this:
- **Frontend** = The restaurant (what customers see)
- **Backend** = The kitchen (where the work happens)

Both need to be running at the same time!

---

## ✅ Step 1: Install Python (Do This First!)

**Why?** Your backend uses Python, just like your frontend uses JavaScript/TypeScript.

### Installation Steps:

1. **Download Python:**
   - Go to: https://www.python.org/downloads/
   - Click the big yellow "Download Python" button
   - Save the file and run it

2. **During Installation:**
   - ✅ **CHECK THIS BOX:** "Add Python to PATH" (very important!)
   - Click "Install Now"
   - Wait for it to finish

3. **Verify It Worked:**
   - Close your current terminal/PowerShell
   - Open a NEW terminal
   - Type: `python --version`
   - You should see: `Python 3.12.x` or similar

**✅ Once Python is installed, come back and continue to Step 2!**

---

## ✅ Step 2: Set Up Backend (Django)

Open PowerShell and run these commands **ONE BY ONE**:

### 2.1: Go to Backend Folder
```powershell
cd backend
```
**What this does:** Navigates to the backend folder (like `cd frontend`)

### 2.2: Create Virtual Environment
```powershell
python -m venv venv
```
**What this does:** Creates a folder called `venv` that will hold all Python packages
**Think of it like:** Creating a separate `node_modules` folder for Python

**You'll see:** A new `venv` folder appears in your backend directory

### 2.3: Activate Virtual Environment
```powershell
.\venv\Scripts\Activate.ps1
```
**What this does:** Activates the virtual environment
**You'll see:** `(venv)` appears at the start of your command line
**This means:** You're now "inside" the backend environment

**If you get an error about execution policy:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then try activating again.

### 2.4: Install Backend Packages
```powershell
pip install -r requirements.txt
```
**What this does:** Installs Django and all other backend packages
**This is like:** Running `npm install` for the frontend
**Takes:** 1-2 minutes (be patient!)

**You'll see:** Lots of text scrolling as packages install

### 2.5: Set Up Database
```powershell
python manage.py makemigrations
```
**What this does:** Creates instructions for database tables
**Wait for:** It to finish (might take a few seconds)

```powershell
python manage.py migrate
```
**What this does:** Creates the actual database file (`db.sqlite3`)
**Wait for:** It to finish

**You'll see:** A new file `db.sqlite3` appears in your backend folder

### 2.6: (Optional) Create Admin User
```powershell
python manage.py createsuperuser
```
**What this does:** Creates an admin account for Django admin panel

**You'll be asked:**
- Username: (type anything, like "admin")
- Email: (press Enter to skip)
- Password: (type a password, you won't see it as you type)
- Password again: (type the same password)

**This is optional** - you can skip it if you want, but it's useful for testing!

### 2.7: Start Backend Server
```powershell
python manage.py runserver
```
**What this does:** Starts the Django server
**You'll see:** 
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

**✅ KEEP THIS TERMINAL OPEN!** The server is now running.

**To stop it later:** Press `Ctrl+C`

---

## ✅ Step 3: Set Up Frontend (You Know This!)

Open a **NEW** PowerShell window (keep the backend one running!):

### 3.1: Go to Frontend Folder
```powershell
cd frontend
```

### 3.2: Install Packages (if not done already)
```powershell
npm install
```
**What this does:** Installs all Angular packages
**Takes:** 1-2 minutes (only needed first time)

### 3.3: Start Frontend Server
```powershell
npm start
```
**OR**
```powershell
ng serve
```
**What this does:** Starts Angular development server
**You'll see:**
```
✔ Browser application bundle generation complete.
Local:   http://localhost:4200/
```

**✅ KEEP THIS TERMINAL OPEN TOO!** The frontend server is now running.

---

## 🎉 Step 4: Test Your Application!

1. **Open your browser**
2. **Go to:** http://localhost:4200
3. **Your website should load!**
4. **The frontend will automatically connect to the backend at** http://localhost:8000

---

## 📝 Quick Reference

### To Start Backend (Terminal 1):
```powershell
cd backend
.\venv\Scripts\Activate.ps1
python manage.py runserver
```

### To Start Frontend (Terminal 2):
```powershell
cd frontend
npm start
```

### To Stop Servers:
- Press `Ctrl+C` in each terminal window

---

## ❓ Troubleshooting

### "Python not found"
- Make sure Python is installed
- Make sure you checked "Add Python to PATH" during installation
- Close and reopen your terminal

### "Execution policy" error when activating venv
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### "Port 8000 already in use"
- Something else is using port 8000
- Change port: `python manage.py runserver 8001`

### "Module not found" errors
- Make sure virtual environment is activated (you see `(venv)`)
- Run `pip install -r requirements.txt` again

### Frontend can't connect to backend
- Make sure backend is running (check Terminal 1)
- Make sure backend shows: "Starting development server at http://127.0.0.1:8000/"

---

## 🎯 Summary

**You need TWO terminals running:**

**Terminal 1 (Backend):**
- Shows: `(venv)` at the start
- Running: `python manage.py runserver`
- URL: http://localhost:8000

**Terminal 2 (Frontend):**
- Running: `npm start` or `ng serve`
- URL: http://localhost:4200

**Browser:**
- Open: http://localhost:4200
- This is your website!

---

## 📚 More Help

- **BEGINNER_GUIDE.md** - Detailed explanations of everything
- **STEP_BY_STEP_SETUP.md** - Step-by-step with explanations
- **SETUP_GUIDE.md** - Advanced setup options

**Need help?** Let me know what step you're on and I'll help you!

