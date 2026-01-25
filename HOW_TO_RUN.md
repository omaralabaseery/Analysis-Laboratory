# ✅ Backend Setup Complete! Here's How to Run Everything

## 🎉 Great News!

Your backend is now fully set up! Here's how to run both frontend and backend together.

---

## 🚀 Quick Start - Run Both Servers

### Step 1: Start Backend Server

Open a PowerShell terminal and run:

```powershell
cd backend
.\venv\Scripts\Activate.ps1
.\venv\Scripts\python.exe manage.py runserver
```

**You'll see:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

**✅ Keep this terminal open!** The backend is now running at http://localhost:8000

---

### Step 2: Start Frontend Server

Open a **NEW** PowerShell terminal and run:

```powershell
cd frontend
npm start
```

**OR**

```powershell
cd frontend
ng serve
```

**You'll see:**
```
✔ Browser application bundle generation complete.
Local:   http://localhost:4200/
```

**✅ Keep this terminal open too!** The frontend is now running at http://localhost:4200

---

### Step 3: Open Your Website!

1. Open your web browser
2. Go to: **http://localhost:4200**
3. Your website should load and connect to the backend automatically!

---

## 📝 Summary

**You need TWO terminal windows:**

**Terminal 1 (Backend):**
```powershell
cd backend
.\venv\Scripts\Activate.ps1
.\venv\Scripts\python.exe manage.py runserver
```
- Shows: `Starting development server at http://127.0.0.1:8000/`
- **Keep this running!**

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm start
```
- Shows: `Local: http://localhost:4200/`
- **Keep this running too!**

**Browser:**
- Open: **http://localhost:4200**

---

## 🛑 To Stop Servers

Press `Ctrl+C` in each terminal window to stop the servers.

---

## ⚠️ Note About Python PATH

Since Python wasn't in your PATH, we're using the full path to Python in the virtual environment:
- `.\venv\Scripts\python.exe` instead of just `python`

This works perfectly! Once the virtual environment is activated, you can use:
- `.\venv\Scripts\python.exe manage.py runserver`

---

## 🎯 What's Working

✅ Backend (Django) is set up
✅ Database (SQLite) is created
✅ All packages are installed
✅ Migrations are applied
✅ Frontend (Angular) is ready

---

## 🐛 Troubleshooting

### Backend won't start?
- Make sure you're in the `backend` folder
- Make sure virtual environment is activated (you see `(venv)` in terminal)
- Try: `.\venv\Scripts\python.exe manage.py runserver`

### Frontend won't start?
- Make sure you're in the `frontend` folder
- Try: `npm install` first (if you haven't already)

### Can't connect frontend to backend?
- Make sure backend is running (check Terminal 1)
- Make sure backend shows it's running on port 8000
- Check that CORS is configured (it should be already)

---

## 🎊 You're All Set!

Now you can test your website functionality! Both servers need to be running at the same time for everything to work.

