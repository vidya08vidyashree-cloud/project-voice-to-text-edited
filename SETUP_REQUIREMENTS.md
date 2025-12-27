# 🔧 System Setup & Verification Guide

Complete guide to verify your system meets all requirements.

---

## ✅ System Requirements Checklist

### Hardware
- [ ] Processor: Intel Core i5 or equivalent
- [ ] RAM: Minimum 4 GB (8 GB recommended)
- [ ] Microphone: USB or built-in
- [ ] Internet: 2 Mbps or better
- [ ] Free Disk Space: 500 MB minimum

### Operating System
- [ ] Windows 10+ OR macOS 10.12+ OR Linux (Ubuntu 18.04+)

### Browser
- [ ] Chrome 90+, Firefox 88+, Edge 90+, or Safari 14+

---

## 🔍 Verification Steps

### Step 1: Verify Operating System

#### Windows
```bash
# Open Command Prompt and run:
ver
```
✅ Should show: Windows 10 or later

#### macOS
```bash
# Open Terminal and run:
sw_vers
```
✅ Should show: Version 10.12 or later

#### Linux
```bash
# Open Terminal and run:
uname -a
```
✅ Should show: Ubuntu 18.04 or later

---

### Step 2: Verify Node.js Installation

#### Check if Installed
```bash
node --version
```

#### Expected Output
```
v20.19.0
```
or higher (v22.12+ also works)

#### If NOT Installed

**Windows:**
1. Go to https://nodejs.org/
2. Download "LTS" version (20.19 or later)
3. Run installer
4. Choose default options
5. Restart your terminal
6. Run `node --version` again

**macOS:**
```bash
# Using Homebrew (install from https://brew.sh first)
brew install node

# Or download from https://nodejs.org/
```

**Linux (Ubuntu):**
```bash
# Using apt package manager
sudo apt update
sudo apt install nodejs npm

# Verify
node --version
npm --version
```

---

### Step 3: Verify npm Installation

```bash
npm --version
```

✅ Expected output: **10.0.0 or higher**

---

### Step 4: Verify Microphone

#### Windows
1. Settings > Privacy & Security > Microphone
2. Ensure microphone is enabled
3. Allow apps to access microphone
4. Scroll down and check Firefox/Chrome/Edge has permission

#### macOS
1. System Preferences > Security & Privacy > Microphone
2. Ensure the app has microphone access

#### Linux (Ubuntu)
```bash
# Check audio devices
arecord -l

# Should show your microphone
```

#### Test Microphone
1. Open browser console (F12)
2. Run in console:
```javascript
navigator.mediaDevices.enumerateDevices().then(devices => {
  devices.forEach(device => {
    if (device.kind === 'audioinput') {
      console.log('✅ Microphone found:', device.label);
    }
  });
});
```

---

### Step 5: Verify Internet Connection

```bash
# Windows (Command Prompt)
ping 8.8.8.8

# macOS/Linux (Terminal)
ping -c 4 8.8.8.8
```

✅ Should show response packets received

**Speed Test:**
1. Go to https://speedtest.net
2. Run test
3. Check download speed: **2 Mbps minimum** (5+ Mbps recommended)

---

### Step 6: Verify Browser Compatibility

Open your browser and check version:

#### Chrome
1. Menu (⋮) > Help > About Google Chrome
2. Should show version 90+

#### Firefox
1. Menu (☰) > Help > About Firefox
2. Should show version 88+

#### Edge
1. Menu (⋯) > Help and feedback > About Microsoft Edge
2. Should show version 90+

#### Safari (macOS)
1. Safari > About Safari
2. Should show version 14+

---

### Step 7: Verify Deepgram Account

1. Go to https://console.deepgram.com
2. Log in or create account
3. Check "Transcription" API is available
4. Create an API key (if not already done)
5. Verify key starts with `dgram_` or similar

---

## 🛠️ Troubleshooting by Issue

### Issue: Node.js not found after installation

**Cause**: PATH not updated

**Solution - Windows:**
1. Close Command Prompt completely
2. Open new Command Prompt
3. Try again: `node --version`

If still not working:
1. Control Panel > System > Environment Variables
2. Check `C:\Program Files\nodejs` in PATH
3. If not there, add it manually
4. Restart computer

**Solution - macOS/Linux:**
```bash
# Verify installation location
which node

# If empty, reinstall or add to PATH in ~/.bashrc or ~/.zshrc
export PATH="/usr/local/bin:$PATH"
```

---

### Issue: npm not found

**Cause**: Node.js installation incomplete

**Solution:**
1. Uninstall Node.js completely
2. Delete folder: `C:\Program Files\nodejs` (Windows)
3. Restart computer
4. Reinstall Node.js from https://nodejs.org/
5. Choose "Add to PATH" during install
6. Restart computer

---

### Issue: npm install is very slow

**Cause**: Network or registry issues

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try with different registry
npm install --registry https://registry.npmjs.org/

# Or use yarn instead
npm install -g yarn
yarn install
```

---

### Issue: Microphone permission denied in browser

**Cause**: Browser hasn't been granted microphone access

**Solution - Chrome:**
1. Click lock icon next to URL
2. Click "Site settings"
3. Find "Microphone"
4. Change to "Allow"
5. Refresh page

**Solution - Firefox:**
1. Click lock icon next to URL
2. Click "Permissions"
3. Find "Microphone"
4. Allow for this site

**Solution - Edge:**
1. Click lock icon next to URL
2. Click "Permissions for this site"
3. Find "Microphone"
4. Allow

---

### Issue: Multiple browser instances using microphone

**Cause**: Another browser tab or app is using microphone

**Solution:**
1. Close all other browser tabs
2. Close other apps: Teams, Zoom, Discord, etc.
3. Restart browser
4. Try again

---

### Issue: Getting "Port 5173 already in use"

**Cause**: Another app is using port 5173

**Solution 1 - Use different port:**
```bash
npm run dev -- --port 3000
# Then open: http://localhost:3000
```

**Solution 2 - Kill process using port:**

Windows:
```bash
# Find process using port 5173
netstat -ano | findstr :5173

# Kill the process (replace PID with the number shown)
taskkill /PID [PID] /F
```

macOS/Linux:
```bash
# Kill process using port 5173
lsof -ti:5173 | xargs kill -9
```

---

## 📋 Pre-Launch Checklist

Run this before starting the app:

- [ ] Windows 10+, macOS 10.12+, or Linux (Ubuntu 18.04+)
- [ ] Node.js 20.19+ installed (`node --version` works)
- [ ] npm 10+ installed (`npm --version` works)
- [ ] Microphone detected and working
- [ ] Internet connection stable (2+ Mbps)
- [ ] Browser (Chrome 90+, Firefox 88+, Edge 90+, Safari 14+)
- [ ] Deepgram account created
- [ ] Deepgram API key obtained

✅ All checks passed? You're ready to go!

---

## 🚀 Launch Commands

```bash
# Navigate to project
cd "c:\Users\vidya\OneDrive\Desktop\project"

# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Open browser
# http://localhost:5173/
```

---

## 📞 Still Having Issues?

1. Check all steps in this document
2. Read [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed troubleshooting
3. Open browser console (F12) and check for error messages
4. Check Node.js and npm versions match requirements
5. Verify Deepgram API key is valid and has permissions

---

## ✨ System Info Command

Get your complete system info:

**Windows (Command Prompt):**
```bash
echo OS: & ver
echo Node: & node --version
echo npm: & npm --version
ipconfig /all
systeminfo | findstr /i "physical memory"
```

**macOS/Linux (Terminal):**
```bash
echo "OS:" && sw_vers
echo "Node:" && node --version
echo "npm:" && npm --version
echo "Memory:" && free -h
ifconfig
```

---

**Document Version**: 1.0  
**Last Updated**: December 24, 2025
