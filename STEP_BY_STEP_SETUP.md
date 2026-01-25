# Step-by-Step Setup - Follow Along!

## Current Status Check ✅
- ✅ Node.js is installed (v24.11.1)
- ✅ Frontend has packages installed (node_modules exists)
- ❌ Python is NOT installed yet
- ❌ Backend virtual environment not created yet

---

## STEP 1: Install Python

### Why?
Python is the programming language your backend uses (just like JavaScript is for your frontend).

### How to Install:

1. **Go to:** https://www.python.org/downloads/
2. **Click** the big yellow "Download Python" button (it will download the latest version)
3. **Run the installer**
4. **IMPORTANT:** On the first screen, check the box that says:
   - ✅ **"Add Python to PATH"** (or "Add python.exe to PATH")
5. **Click "Install Now"**
6. **Wait for installation to finish**
7. **Close the installer**

### Verify Installation:

Open a **NEW** PowerShell window and type:
```powershell
python --version
```

You should see something like: `Python 3.12.x` or `Python 3.11.x`

**If you see an error:** 
- Make sure you checked "Add Python to PATH" during installation
- Close and reopen your terminal/PowerShell
- Try restarting your computer if it still doesn't work

---

## STEP 2: Set Up Backend (After Python is Installed)

Once Python is installed, come back here and we'll continue!

### What We'll Do:
1. Create a virtual environment (like a separate folder for backend packages)
2. Install Django and other backend packages
3. Set up the database
4. Start the backend server

---

## STEP 3: Set Up Frontend (Quick Check)

Your frontend is mostly ready! We just need to make sure packages are installed:

```powershell
cd frontend
npm install
```

This might take a minute. It installs all the Angular packages your frontend needs.

---

## STEP 4: Run Both Servers

Once everything is set up, you'll run:

**Terminal 1 - Backend:**
```powershell
cd backend
.\venv\Scripts\Activate.ps1
python manage.py runserver
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm start
```

Then open `http://localhost:4200` in your browser!

---

## Need Help?

After you install Python, let me know and I'll help you with the next steps!

