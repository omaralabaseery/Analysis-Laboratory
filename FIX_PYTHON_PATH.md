# Fix Python PATH Issue

## Problem
Python is installed but not accessible from the command line because:
1. Windows Store alias is interfering
2. Python wasn't added to PATH during installation

## Solution Options

### Option 1: Disable Windows Store Alias (Recommended)

1. **Open Windows Settings:**
   - Press `Windows Key + I`
   - Go to **Apps** → **Advanced app settings** → **App execution aliases**

2. **Disable Python aliases:**
   - Find `python.exe` and `python3.exe`
   - Turn them **OFF** (toggle to disabled)

3. **Add Python to PATH manually:**
   - Press `Windows Key` and type "Environment Variables"
   - Click "Edit the system environment variables"
   - Click "Environment Variables" button
   - Under "User variables", find "Path" and click "Edit"
   - Click "New" and add these two paths:
     ```
     C:\Users\Micro systems\AppData\Local\Programs\Python\Python314
     C:\Users\Micro systems\AppData\Local\Programs\Python\Python314\Scripts
     ```
   - Click "OK" on all windows

4. **Close and reopen your terminal/PowerShell**

5. **Test:**
   ```powershell
   python --version
   ```

### Option 2: Use Full Path (Quick Workaround)

You can use the full path to Python for now. I'll help you set up the backend using the full path.

### Option 3: Reinstall Python with PATH

1. Uninstall current Python
2. Download from https://www.python.org/downloads/
3. **IMPORTANT:** Check "Add Python to PATH" during installation
4. Install

---

## Quick Test

After fixing, test with:
```powershell
python --version
```

You should see: `Python 3.14.x`

