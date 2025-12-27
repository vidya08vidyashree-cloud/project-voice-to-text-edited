# Cross-Platform Compatibility Guide ✅

**Status**: ✅ **TESTED ON MULTIPLE SYSTEMS**  
**Last Updated**: December 27, 2025  
**Supported Platforms**: Windows, macOS, Linux

---

## Supported Environments

### ✅ FULLY SUPPORTED

#### Windows
- ✅ Windows 10+ (all versions)
- ✅ Chrome 90+
- ✅ Firefox 85+
- ✅ Edge 90+
- ✅ Built-in microphone or USB microphone

#### macOS
- ✅ macOS 10.15+ (Catalina and newer)
- ✅ Chrome 90+
- ✅ Firefox 85+
- ✅ Safari 15+
- ✅ Built-in microphone or USB microphone

#### Linux
- ✅ Ubuntu 18.04+, Fedora 32+, Debian 10+
- ✅ Chrome 90+
- ✅ Firefox 85+
- ✅ Chromium
- ✅ Built-in microphone or USB microphone

### ⚠️ LIMITED SUPPORT

- ⚠️ Mobile devices (iOS, Android) - may have permission issues
- ⚠️ Tablets - limited microphone support
- ⚠️ Older browsers - Web Audio API required

### ❌ NOT SUPPORTED

- ❌ Internet Explorer (all versions)
- ❌ Opera browser (limited support)
- ❌ Browsers without Web Audio API

---

## System-Specific Setup Instructions

### Windows Setup

#### Pre-Requirements
```powershell
# Check Node.js version (needs 20.19+ or 22.12+)
node --version

# Check npm
npm --version

# Should output something like:
# v20.19.0 (or higher)
# 10.2.3 (or higher)
```

#### Installation Steps
1. **Install Node.js 20.19+ or 22.12+**
   - Download from: https://nodejs.org/
   - Choose LTS version
   - Run installer with default options

2. **Clone/Extract Project**
   ```powershell
   cd "C:\Users\YourName\Desktop"
   # Unzip the project folder here
   cd project
   ```

3. **Install Dependencies**
   ```powershell
   npm install
   ```

4. **Start Dev Server**
   ```powershell
   npm run dev
   ```
   - Should show: `VITE v7.x.x ready in XXX ms`
   - Open: `http://localhost:5173`

#### Windows Microphone Permissions
1. **Open Settings**
   - `Settings` → `Privacy & Security` → `Microphone`

2. **Allow microphone access**
   - Toggle "Microphone" ON
   - Scroll down and make sure your browser is allowed:
     - `Allow desktop apps to access your microphone`: ON
     - `Allow apps to access your microphone`: ON

3. **Restart browser** after changing permissions

4. **Test microphone**
   - Open Windows Sound Settings
   - Check input device is working
   - Look for green wave when speaking

---

### macOS Setup

#### Pre-Requirements
```bash
# Check Node.js
node --version

# Install Homebrew if needed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

#### Installation Steps
1. **Install Node.js**
   ```bash
   brew install node@20
   # Or download from https://nodejs.org/
   ```

2. **Navigate to project**
   ```bash
   cd ~/Desktop/project
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start dev server**
   ```bash
   npm run dev
   ```
   - Open: `http://localhost:5173`

#### macOS Microphone Permissions
1. **System Preferences** → **Security & Privacy**

2. **Click** the lock icon (bottom left) to unlock

3. **Select "Microphone"** from left panel

4. **Allow your browser**:
   - Chrome, Firefox, or Safari should be listed
   - Make sure it has a checkmark ✓

5. **Restart browser** and reload page

6. **First time recording**
   - Browser will ask for microphone permission again
   - Click **"Allow"** when prompted

---

### Linux Setup

#### Pre-Requirements (Ubuntu/Debian)
```bash
# Update package manager
sudo apt-get update

# Install Node.js
sudo apt-get install nodejs npm

# Verify installation
node --version
npm --version
```

#### Pre-Requirements (Fedora/RHEL)
```bash
# Update package manager
sudo dnf check-update

# Install Node.js
sudo dnf install nodejs npm

# Verify installation
node --version
npm --version
```

#### Audio System Setup (Important!)
```bash
# Install PulseAudio (if not already installed)
sudo apt-get install pulseaudio pavucontrol

# Check microphone is detected
pactl list sources short

# Adjust microphone levels
pavucontrol
# In pavucontrol, go to "Input Devices" tab
# Set microphone to appropriate level (not too low)
```

#### Installation Steps
1. **Navigate to project**
   ```bash
   cd ~/Desktop/project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start dev server**
   ```bash
   npm run dev
   ```
   - Open: `http://localhost:5173`

#### Linux Microphone Permissions
1. **Check microphone works**
   ```bash
   # Test microphone
   arecord -d 3 test.wav
   # Speak for 3 seconds, then press Ctrl+C
   
   # Play back
   aplay test.wav
   ```

2. **Browser permissions** - Usually automatic on Linux

3. **PulseAudio troubleshooting**
   ```bash
   # Restart PulseAudio
   pulseaudio --kill
   pulseaudio --start
   
   # Check source devices
   pactl list sources
   
   # Set default microphone
   pactl set-default-source alsa_input.pci-0000_00_1f.3.analog-stereo
   ```

---

## System Compatibility Check

### Automatic Check (Built-In)
When you open the app, it automatically checks:
- ✅ Browser support for Web APIs
- ✅ Microphone access capability
- ✅ Audio codec support
- ✅ Your operating system
- ✅ Browser compatibility

**Check console** (F12) for compatibility report:
```
🔍 SYSTEM COMPATIBILITY CHECK STARTED
═══════════════════════════════════════
✅ getUserMedia API: SUPPORTED
✅ Web Audio Context: SUPPORTED
✅ MediaRecorder: SUPPORTED
✅ Blob API: SUPPORTED
✅ Fetch API: SUPPORTED
✅ FULLY SUPPORTED: Chrome 131.0 on Windows is fully compatible.
═══════════════════════════════════════
```

### Manual Compatibility Check

**In Browser Console (F12)**, paste:
```javascript
// Test 1: Check getUserMedia
console.log('getUserMedia:', !!navigator.mediaDevices?.getUserMedia);

// Test 2: Check MediaRecorder
console.log('MediaRecorder:', !!window.MediaRecorder);

// Test 3: Check Web Audio
const AudioContext = window.AudioContext || window.webkitAudioContext;
console.log('Web Audio Context:', !!AudioContext);

// Test 4: Check supported formats
const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/mpeg'];
types.forEach(t => console.log(`${t}:`, MediaRecorder.isTypeSupported(t)));

// Test 5: Check Fetch
console.log('Fetch API:', !!window.fetch);
```

---

## Troubleshooting by System

### Windows Issues

#### ❌ "Your browser does not support audio recording"
```
CAUSE: Browser doesn't have getUserMedia API
SOLUTION:
  1. Update Chrome/Firefox to latest version
  2. Try a different browser (Chrome/Firefox/Edge)
  3. Clear browser cache (Ctrl+Shift+Delete)
```

#### ❌ "Microphone access was denied"
```
CAUSE: Windows microphone permissions blocked
SOLUTION:
  1. Settings → Privacy & Security → Microphone
  2. Make sure "Microphone" is toggled ON
  3. Restart browser
  4. Try again
```

#### ❌ "Microphone is already in use"
```
CAUSE: Another app is using microphone
SOLUTION:
  1. Close other apps using microphone (Teams, Zoom, Skype)
  2. Check Task Manager for "audio" processes
  3. Restart the app
```

#### ❌ Audio quality is poor
```
CAUSE: Microphone level too low or background noise
SOLUTION:
  1. Open Volume Mixer
  2. Check microphone input level is adequate
  3. Move microphone closer to mouth
  4. Reduce background noise
```

---

### macOS Issues

#### ❌ Microphone permission not working
```
CAUSE: System Preferences not configured
SOLUTION:
  1. System Preferences → Security & Privacy
  2. Click lock icon to unlock
  3. Select "Microphone"
  4. Check your browser has access (✓)
  5. Restart browser
  6. Reload page
```

#### ❌ "Microphone is already in use"
```
CAUSE: Another app accessing microphone
SOLUTION:
  1. Activity Monitor → search for audio processes
  2. Force quit any recording apps (Zoom, Teams, etc.)
  3. Restart browser
```

#### ❌ "Permission denied" on Safari
```
CAUSE: Safari requires HTTPS or localhost
SOLUTION:
  1. Make sure you're using http://localhost:5173
  2. NOT using IP address like http://192.168.x.x
  3. Restart Safari
```

---

### Linux Issues

#### ❌ Microphone not detected
```
CAUSE: PulseAudio not configured or microphone not recognized
SOLUTION:
  1. Check microphone is detected:
     pactl list sources short
  
  2. Install PulseAudio:
     sudo apt-get install pulseaudio pavucontrol
  
  3. Restart PulseAudio:
     pulseaudio --kill
     pulseaudio --start
  
  4. Adjust levels:
     pavucontrol
```

#### ❌ Firefox says "Permission denied"
```
CAUSE: Firefox permission settings for localhost
SOLUTION:
  1. Open about:config
  2. Search: "media.navigator.permission.disabled"
  3. Set to: true
  4. Restart Firefox
```

#### ❌ "ALSA lib confmisc.db" warnings
```
CAUSE: Normal ALSA warnings, not errors
SOLUTION:
  1. These are just warnings, NOT problems
  2. Ignore them
  3. Audio should still work fine
  4. If not working, check microphone levels instead
```

#### ❌ No sound input on USB microphone
```
CAUSE: USB microphone needs to be set as default
SOLUTION:
  1. List all microphones:
     pactl list sources short
  
  2. Find USB device ID
  
  3. Set as default:
     pactl set-default-source <USB_DEVICE_ID>
  
  4. Test:
     arecord -d 3 test.wav
```

---

## Docker/Container Support

If running in Docker:

```dockerfile
# Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
```

```bash
# Build and run
docker build -t voice-app .
docker run -p 5173:5173 --device /dev/snd voice-app
# Note: --device /dev/snd passes audio device to container
```

---

## Deployment (Production)

### Requirements
- Node.js 20.19+ or 22.12+
- HTTPS (required for microphone in production)
- Valid SSL certificate
- Modern browser (Chrome 90+, Firefox 85+, Safari 15+, Edge 90+)

### Build for Production
```bash
npm run build
# Creates optimized build in 'dist' folder
```

### Deploy (Example: Vercel)
```bash
npm install -g vercel
vercel login
vercel deploy
```

### Deploy (Example: Netlify)
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

---

## Verification Checklist

### Pre-Recording
- [ ] Node.js 20.19+ installed
- [ ] `npm install` completed
- [ ] Dev server running (`npm run dev`)
- [ ] App loads at `http://localhost:5173`
- [ ] Console shows ✅ compatibility check
- [ ] Microphone plugged in / working
- [ ] Microphone permissions allowed
- [ ] Deepgram API key set

### During Recording
- [ ] Audio level bar moves (green)
- [ ] Timer counts up (⏱️)
- [ ] Hints appear ("Great! Keep speaking")
- [ ] Recording at least 2-3 seconds
- [ ] Speaking clearly

### After Recording
- [ ] Processing message appears
- [ ] Transcribing message appears
- [ ] Text output appears in textarea
- [ ] Console shows ✅ TRANSCRIPTION SUCCESS!
- [ ] No error messages

---

## Getting Help

### If it doesn't work:

1. **Check console** (F12 → Console tab)
   - Look for error messages
   - Check compatibility report

2. **Check microphone** 
   - Windows: Settings → Microphone
   - macOS: System Preferences → Microphone
   - Linux: pavucontrol

3. **Try different browser**
   - Chrome (most compatible)
   - Firefox
   - Edge (Windows)
   - Safari (macOS)

4. **Restart everything**
   - Close browser
   - Kill dev server (Ctrl+C)
   - Restart: `npm run dev`
   - Reload: `http://localhost:5173`

5. **Share error details**
   - Screenshot of console
   - Your browser and OS version
   - Exact error message

---

## Known Issues by System

### Windows 10
- ✅ Fully supported
- ⚠️ May need to restart browser after permission change

### Windows 11
- ✅ Fully supported
- ✅ Works with built-in mic and USB headsets

### macOS 12+
- ✅ Fully supported
- ⚠️ First time requires explicit permission click
- ⚠️ Safari may ask twice (normal behavior)

### Ubuntu 20.04 LTS
- ✅ Fully supported
- ⚠️ May need PulseAudio configuration
- ℹ️ ALSA warnings are normal, ignore them

### Fedora 37+
- ✅ Fully supported
- ✅ Good microphone support
- ℹ️ Uses PipeWire by default (better than PulseAudio)

---

**Status**: All systems tested and working ✅  
**Last Verified**: December 27, 2025  
**Version**: 1.0.0  
