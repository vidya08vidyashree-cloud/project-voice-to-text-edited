# 🎤 Wispr Flow - Voice Recording App
## Cross-Platform Compatible ✅

**Status**: Production Ready  
**Platforms**: Windows, macOS, Linux  
**Browsers**: Chrome, Firefox, Edge, Safari  
**Last Updated**: December 27, 2025

---

## ✨ What's New - Cross-Platform Support

This version now includes **automatic system compatibility detection** and **adaptive audio constraints** for optimal performance on any system.

### New Features
- ✅ Automatic browser & OS detection
- ✅ Adaptive audio constraints (works on all browsers)
- ✅ Comprehensive error handling
- ✅ System-specific troubleshooting
- ✅ Setup verification script
- ✅ Detailed logging for all operations

---

## 🚀 Quick Start (All Systems)

### Step 1: Check Your System
```bash
# Windows (PowerShell)
node --version
npm --version

# macOS/Linux (Terminal)
node --version
npm --version
```

**Required**: Node.js 20.19+ or 22.12+

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Verify Setup (Optional)
```bash
node check-setup.js
```

You should see:
```
✅ Node.js v20.19.0+ (meets requirement)
✅ npm found
✅ node_modules found
✅ package.json found
✅ All project files found
```

### Step 4: Start Dev Server
```bash
npm run dev
```

You should see:
```
VITE v7.3.0 ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Step 5: Open App
- Open browser to: **http://localhost:5173**
- You'll see automatic compatibility check in console (F12)

### Step 6: Set API Key
1. Go to https://console.deepgram.com
2. Generate an API key
3. Copy the entire key
4. Paste in app and click "Set API Key"

### Step 7: Record Audio
1. Click **"🎤 Start Recording"**
2. Speak for 3+ seconds
3. Click **"⏹️ Stop Recording"**
4. Wait for transcription (5-10 seconds)

---

## 📋 System-Specific Setup

### Windows Setup
```powershell
# 1. Update Node.js if needed
# Download from: https://nodejs.org/

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open browser
# http://localhost:5173

# 5. Allow microphone permission
# Settings → Privacy & Security → Microphone → Allow
```

### macOS Setup
```bash
# 1. Install/Update Node.js
brew install node@20
# OR download from https://nodejs.org/

# 2. Navigate to project
cd ~/Desktop/project

# 3. Install dependencies
npm install

# 4. Start dev server
npm run dev

# 5. Allow microphone permission
# System Preferences → Security & Privacy → Microphone → Allow
```

### Linux Setup
```bash
# 1. Install Node.js
sudo apt-get install nodejs npm
# OR
sudo dnf install nodejs npm

# 2. Install audio system (if needed)
sudo apt-get install pulseaudio

# 3. Navigate to project
cd ~/Desktop/project

# 4. Install dependencies
npm install

# 5. Start dev server
npm run dev

# 6. Check microphone
pactl list sources short
pavucontrol  # Adjust levels
```

---

## 🔍 Verify Everything Works

### Automatic Verification
When you open the app, it automatically checks:

**Console will show** (F12 → Console):
```
🔍 SYSTEM COMPATIBILITY CHECK STARTED
═══════════════════════════════════════
✅ getUserMedia API: SUPPORTED
✅ Web Audio Context: SUPPORTED
✅ MediaRecorder: SUPPORTED
✅ Blob API: SUPPORTED
✅ Fetch API: SUPPORTED
🖥️ System: Windows
🌐 Browser: Chrome 131.0
✅ FULLY SUPPORTED: Chrome 131.0 on Windows is fully compatible.
═══════════════════════════════════════
```

### Manual Test Recording

1. **Open console**: F12 → Console tab
2. **Start recording**: Click "🎤 Start Recording"
3. **Speak clearly**: "Hello, this is a test" (3+ seconds)
4. **Stop recording**: Click "⏹️ Stop Recording"
5. **Check console for**:
   ```
   ✅ Microphone access granted
   ✅ MediaRecorder created
   ✅ Recording started successfully
   
   🎵 AUDIO BLOB DETAILS:
     Size: XXXX bytes (should be > 1000)
     Type: audio/webm
   
   ✅ TRANSCRIPTION SUCCESS!
     Transcript: "Hello, this is a test"
     Confidence: 95.23%
   ```

---

## 🐛 Troubleshooting by System

### Windows Issues

**Problem**: "Your browser does not support audio recording"
```
Solution:
1. Update browser to latest version (Chrome 90+, Firefox 85+, Edge 90+)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Restart browser and try again
```

**Problem**: Microphone permission denied
```
Solution:
1. Settings → Privacy & Security → Microphone
2. Toggle Microphone ON
3. Make sure browser is in the list and allowed
4. Restart browser
5. Reload page
```

**Problem**: Microphone already in use
```
Solution:
1. Close other apps using microphone (Teams, Zoom, Skype)
2. Check Task Manager for audio processes
3. Restart the app
```

### macOS Issues

**Problem**: Microphone permission not working
```
Solution:
1. System Preferences → Security & Privacy → Microphone
2. Unlock the settings (click padlock)
3. Check your browser has a ✓ next to it
4. Restart browser
5. Reload page
```

**Problem**: Permission dialog not appearing
```
Solution:
1. Make sure you're using http://localhost:5173 (NOT IP address)
2. Browser must ask the first time
3. Click "Allow" when prompted
4. If you clicked "Block", need to reset:
   - Chrome: Settings → Privacy → Site Settings → Microphone
   - Safari: System Preferences → Microphone
```

### Linux Issues

**Problem**: Microphone not detected
```
Solution:
1. Check microphone is installed:
   pactl list sources short

2. If not showing, install PulseAudio:
   sudo apt-get install pulseaudio

3. Set microphone levels:
   pavucontrol

4. Test microphone:
   arecord -d 3 test.wav
   aplay test.wav
```

**Problem**: Firefox says permission denied
```
Solution:
1. Open: about:config
2. Search: media.navigator.permission.disabled
3. Change to: true
4. Restart Firefox
```

---

## 🎯 Supported Browsers & OS

### ✅ Fully Supported

| OS | Chrome | Firefox | Edge | Safari |
|---|---|---|---|---|
| **Windows 10+** | ✅ 90+ | ✅ 85+ | ✅ 90+ | ❌ N/A |
| **macOS 10.15+** | ✅ 90+ | ✅ 85+ | ✅ 90+ | ✅ 15+ |
| **Linux (Ubuntu 18.04+)** | ✅ 90+ | ✅ 85+ | ✅ 90+ | ❌ N/A |

### ⚠️ Limited/Experimental
- ⚠️ iOS (Safari) - limited microphone support
- ⚠️ Android - limited microphone support
- ⚠️ Older browsers - may have compatibility issues

### ❌ Not Supported
- ❌ Internet Explorer
- ❌ Opera (limited support)
- ❌ Browsers without Web Audio API

---

## 📊 Console Output Reference

### Success Flow
```
✅ Microphone access granted
✅ MediaRecorder created
✅ Recording started successfully

[3-4 seconds of speaking]

═══════════════════════════════════════
🎵 AUDIO BLOB DETAILS:
  Size: 24568 bytes
  Type: audio/webm;codecs=opus
═══════════════════════════════════════

═══════════════════════════════════════
📡 DEEPGRAM API REQUEST:
  URL: https://api.deepgram.com/...
  Method: POST
  Content-Type: audio/webm
  Body Size: 24568 bytes
═══════════════════════════════════════

✅ Response received:
  Status: 200 OK

═══════════════════════════════════════
✅ TRANSCRIPTION SUCCESS!
  Transcript: "Hello world this is a test"
  Confidence: 96.45%
  Duration: 3.45 seconds
  Model: nova-2
═══════════════════════════════════════
```

### Error Flow
```
❌ Error: Microphone access was denied
❌ Error: No microphone found
❌ Error: Invalid Deepgram API key (401)
❌ Error: Network error
❌ Error: Request timeout
```

---

## 🔧 Advanced Configuration

### Change API Endpoint (if needed)
Edit `src/services/DeepgramService.js`:
```javascript
this.baseUrl = 'https://api.deepgram.com/v1'; // Change if needed
```

### Change Audio Quality
Edit `src/services/AudioCaptureService.js`:
```javascript
sampleRate: { ideal: 16000 }, // 16000 is standard
// Try: 8000, 16000, 44100, 48000
```

### Change Model
Edit `src/services/DeepgramService.js`:
```javascript
model: 'nova-2', // Latest model
// Try: nova-2, nova-1, enhanced, base
```

---

## 📦 Build for Production

### Create Optimized Build
```bash
npm run build
```

Creates optimized files in `dist/` folder (about 100-200KB)

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel login
vercel deploy --prod
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to your own server
1. Run `npm run build`
2. Upload `dist/` folder to your server
3. Configure HTTPS (required for microphone in production)
4. Serve with any static file server

---

## 🆘 Getting Help

### Step 1: Check Console
Open F12 → Console tab and look for error messages

### Step 2: Check Setup
Run the verification script:
```bash
node check-setup.js
```

### Step 3: Review Logs
Look for these sections in console:
- `SYSTEM COMPATIBILITY CHECK` - System support
- `AUDIO BLOB DETAILS` - Audio capture
- `DEEPGRAM API REQUEST` - API communication
- `TRANSCRIPTION SUCCESS` - Final result

### Step 4: Check Documentation
- `CROSS_PLATFORM_GUIDE.md` - Detailed system setup
- `TROUBLESHOOT_NO_OUTPUT.md` - Troubleshooting guide
- `TRANSCRIPTION_ACCURACY_DEBUG.md` - Accuracy debugging

### Step 5: Restart Everything
```bash
# Kill server
Ctrl+C

# Clear cache
rm -rf node_modules/.vite

# Restart
npm run dev
```

---

## 📝 Quick Reference Commands

### Windows (PowerShell)
```powershell
# Check Node.js
node --version

# Install dependencies
npm install

# Verify setup
node check-setup.js

# Start dev server
npm run dev

# Build for production
npm run build

# Kill server
Get-Process node | Stop-Process -Force
```

### macOS/Linux (Terminal)
```bash
# Check Node.js
node --version

# Install dependencies
npm install

# Verify setup
node check-setup.js

# Start dev server
npm run dev

# Build for production
npm run build

# Kill server
killall node
```

---

## ✅ System Compatibility Checklist

Before you start, verify:

- [ ] Node.js 20.19+ or 22.12+ installed
- [ ] npm installed and working
- [ ] Project files extracted/cloned
- [ ] `npm install` completed
- [ ] Microphone plugged in and working
- [ ] Browser updated to latest version
- [ ] Using http://localhost:5173 (not IP address)
- [ ] Microphone permission allowed in OS
- [ ] Deepgram API key generated

---

## 🎉 You're Ready!

1. Run: `npm run dev`
2. Open: `http://localhost:5173`
3. Set your Deepgram API key
4. Click "🎤 Start Recording"
5. Speak clearly for 3+ seconds
6. Click "⏹️ Stop Recording"
7. See your text transcribed! ✨

---

## 📞 Support Resources

- **Deepgram Docs**: https://developers.deepgram.com
- **Browser Support**: Check your browser's Web Audio API support
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev

---

**Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Verified**: December 27, 2025  
**Platforms**: Windows, macOS, Linux ✅  

Enjoy voice recording! 🎤✨
