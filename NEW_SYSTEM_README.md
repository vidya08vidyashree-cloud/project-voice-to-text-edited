# 🎤 Wispr Flow - Quick Start Guide for New Systems

Welcome! This guide will get you up and running with **Wispr Flow** (voice-to-text application) on any system in under 10 minutes.

---

## ⚡ Quick Start (5 Minutes)

### Step 1: Verify Your System Setup (2 min)
```bash
node check-setup.js
```
**What to expect**: ✅ checkmarks for all items
- If you see ❌: Fix issues listed below in **Troubleshooting**

### Step 2: Install Dependencies (2 min)
```bash
npm install
```
**What this does**: Downloads all required libraries (React, Vite, etc.)
**Time**: Usually 2-3 minutes (depends on internet speed)

### Step 3: Start the Application (1 min)
```bash
npm run dev
```
**What to expect**:
```
VITE v7.3.0  ready in 836 ms

  ➜  Local:   http://localhost:5173/
```

### Step 4: Open in Browser
- Click the link or go to: **http://localhost:5173/**
- Browser should open automatically ✅

---

## 🔑 Get Your Deepgram API Key (1 Minute)

1. Go to: https://console.deepgram.com
2. Sign up for FREE account (or login)
3. Click **"Create API Key"**
4. Copy the key (looks like: `b1234567890abcdef1234567890abcd`)
5. In the app, paste it in the **"Enter API Key"** box
6. Click **"Set API Key"** ✅

**Free Tier**: 50,000 audio minutes per month (more than enough for testing!)

---

## 🎤 How to Use the App

### Method 1: Click Button
1. Click **"🎤 Start Recording"**
2. Speak clearly for 3-10 seconds
3. Click **"⏹️ Stop Recording"**
4. Wait 2-5 seconds for transcription
5. Text appears in the output box ✅

### Method 2: Keyboard Shortcut (Ctrl+Space)
1. Click in the text output box
2. Hold **Ctrl+Space** (don't release!)
3. Speak clearly
4. Release the Space key
5. Text appears automatically ✅

**Note**: Works in any text input area, not just the app!

---

## 📋 System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **Operating System** | Windows 7, macOS 10.12, or Linux | Windows 10+, macOS 10.15+, Linux (recent) |
| **Node.js** | 20.19 or 22.12+ | Latest LTS |
| **npm** | 10.0+ | Latest |
| **RAM** | 2 GB | 4+ GB |
| **Microphone** | Any USB or built-in | USB quality microphone |
| **Internet** | 2 Mbps | 5+ Mbps |
| **Browser** | Chrome 90+, Firefox 88+, Edge 90+, Safari 14+ | Latest versions |

---

## ✅ Verification Steps

After starting the app, verify everything works:

### Check 1: Browser Console (Press F12)
Look for: `✅ Microphone access granted`
- If you see ❌: Click the 🔒 icon in address bar → Allow microphone

### Check 2: Make Test Recording
1. Say: "Hello, this is a test"
2. Stop recording
3. Text should appear: "Hello this is a test"
4. Confidence score should be > 0.7

### Check 3: Try Keyboard PTT
1. Click in text area
2. Hold Ctrl+Space + speak + release
3. Text should be added

---

## 🛠️ Project Structure

```
wispr-flow/
├── src/
│   ├── App.jsx                          # Main app component
│   ├── App.css                          # Styling
│   ├── main.jsx                         # Entry point
│   └── services/
│       ├── AudioCaptureService.js       # Microphone control
│       ├── DeepgramService.js           # Speech-to-text API
│       └── SystemCompatibilityChecker.js # System detection
├── public/                              # Static files
├── package.json                         # Dependencies
├── vite.config.js                       # Build config
├── check-setup.js                       # Setup verifier
└── index.html                           # HTML template
```

---

## 🐛 Troubleshooting

### Problem: "Microphone access denied" ❌

**Windows**:
1. Settings → Privacy & Security → Microphone
2. Ensure "Microphone" is turned ON
3. Scroll down → Ensure app/browser has microphone access
4. Click "Allow" if asked

**macOS**:
1. System Preferences → Security & Privacy → Microphone
2. Click the 🔒 to unlock
3. Ensure browser is checked in the list
4. Close and reopen browser

**Linux**:
```bash
# Install audio control
sudo apt-get install pavucontrol

# Run and configure microphone
pavucontrol
```

---

### Problem: No text appears after recording ❌

**Check 1**: Verify microphone is working
```bash
# Windows: Check in Sound Settings
# macOS: System Preferences → Sound → Input
# Linux: pavucontrol or alsamixer
```

**Check 2**: Check browser console (F12)
Look for:
- ✅ "Audio chunk" messages (good signal)
- ✅ "Response received. Status: 200" (API working)
- ❌ "401" error (bad API key)
- ❌ "NetworkError" (no internet)

**Check 3**: Verify API Key
- Go to https://console.deepgram.com
- Copy key again (exactly, no spaces)
- Paste in app and click "Set API Key"

**Check 4**: Check Internet Connection
- Open Google.com → Should load
- If slow: Try recording 5+ seconds of audio

---

### Problem: "Invalid API Key" ❌

**Solution**:
1. Go to: https://console.deepgram.com
2. Login to your account
3. Click **API Keys** section
4. **Copy** (the entire key)
5. Paste in app (no spaces before/after)
6. Click **"Set API Key"**

**If still fails**:
- Check if API key has spaces
- Check if you copied entire key
- Try creating a NEW API key

---

### Problem: Keyboard PTT (Ctrl+Space) not working ❌

**Check 1**: Make sure you set API key first
- Enter API key → click "Set API Key" ✅

**Check 2**: Click in the text output box
- PTT only works when text area has focus

**Check 3**: Try different keyboard combination
- **Windows/Linux**: Try `Ctrl+Space`
- **macOS**: Try `Cmd+Space` (if Ctrl doesn't work)

**Check 4**: Check browser console
- Open F12 → Console tab
- Look for error messages
- Report to developer if you see errors

---

### Problem: Recording works but text is wrong ❌

**Cause**: Background noise or unclear speech

**Solutions**:
1. **Move to quiet room** (turn off TV, fans, music)
2. **Speak more clearly** (not too fast, not too slow)
3. **Move microphone closer** (6-12 inches away)
4. **Avoid background noise** (typing, paper rustling)
5. **Check microphone is not muted**

**Audio Quality Tips**:
- ✅ Clear, normal speaking voice
- ✅ Complete sentences (not single words)
- ✅ 3-10 seconds per recording
- ✅ Pause 1 second between sentences
- ❌ Whispering or very loud shouting
- ❌ Very fast or very slow speech

---

### Problem: "Node.js version too old" ❌

**Solution**:
```bash
# Download latest Node.js
https://nodejs.org/

# Current requirement: 20.19+ or 22.12+
# Check your version:
node --version
```

After updating Node.js, restart your terminal and try again.

---

### Problem: "npm install" fails ❌

**Try these steps**:

**Step 1**: Clear npm cache
```bash
npm cache clean --force
```

**Step 2**: Delete node_modules
```bash
# Windows
rmdir /s /q node_modules
del package-lock.json

# macOS/Linux
rm -rf node_modules package-lock.json
```

**Step 3**: Reinstall
```bash
npm install
```

**Step 4**: If still fails
- Check internet connection
- Try with different network or mobile hotspot
- Restart computer and try again

---

### Problem: Port 5173 already in use ❌

**Windows**:
```powershell
netstat -ano | findstr :5173
# Note the PID number
taskkill /PID <number> /F
npm run dev
```

**macOS/Linux**:
```bash
lsof -ti:5173 | xargs kill -9
npm run dev
```

---

### Problem: Browser shows blank page ❌

**Try**:
1. **Ctrl+Shift+R** (force refresh)
2. **Clear browser cache**
3. **Try different browser** (Chrome, Firefox, Edge)
4. **Check console** (F12) for errors
5. **Restart npm**: `npm run dev` again

---

## 📚 Understanding the App

### How Voice Recording Works

1. **You speak** → Microphone captures audio
2. **Audio is processed** → Noise cancelled, enhanced
3. **Sent to Deepgram** → API converts speech to text
4. **Text appears** → In the output box with confidence score

### Audio Quality Features

- ✅ **Echo Cancellation**: Removes background echo
- ✅ **Noise Suppression**: Filters background noise
- ✅ **Auto Gain Control**: Keeps volume consistent
- ✅ **16kHz Sample Rate**: Optimal for speech recognition
- ✅ **Multiple MIME Types**: Works with all browsers

### Cross-Platform Support

This app works on:
- ✅ **Windows 7+** (all modern versions)
- ✅ **macOS 10.12+** (all modern versions)
- ✅ **Linux** (Ubuntu, Fedora, etc.)
- ✅ **Chrome, Firefox, Edge, Safari**

**System Compatibility Check**:
The app automatically detects your system and configures settings for best performance!

---

## 🚀 Advanced Features

### Clear Output
Click the **"Clear"** button to clear the text area

### Copy Output
Click the **"Copy"** button to copy text to clipboard

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Ctrl+Space** | Start/Stop recording |
| **Alt+Space** | Alternative shortcut |
| **Ctrl+A** | Select all text |
| **Ctrl+C** | Copy text |
| **F12** | Open developer console (for debugging) |

---

## 🔒 Security & Privacy

### Your Data is Safe Because:
- ✅ API key never stored locally (you enter it each time)
- ✅ Audio only sent to Deepgram API (over HTTPS)
- ✅ No data sent to other servers
- ✅ No tracking or analytics
- ✅ Open source - you can see all code

### Deepgram Privacy:
- Audio deleted after transcription (you can request deletion)
- See their policy: https://deepgram.com/privacy

### Best Practices:
- ✅ Use your own Deepgram account
- ✅ Don't share API key with others
- ✅ Use HTTPS in production (not on localhost)
- ✅ Rotate API keys periodically

---

## 📞 Need Help?

### Check These First:
1. **[VOICE_RECORDING_GUIDE.md](VOICE_RECORDING_GUIDE.md)** - Audio recording issues
2. **[TROUBLESHOOT_NO_OUTPUT.md](TROUBLESHOOT_NO_OUTPUT.md)** - No output errors
3. **[CROSS_PLATFORM_GUIDE.md](CROSS_PLATFORM_GUIDE.md)** - OS-specific help
4. **[SYSTEM_REQUIREMENTS.md](SYSTEM_REQUIREMENTS.md)** - Full requirements list

### Debug Steps:

**Step 1**: Run setup verification
```bash
node check-setup.js
```

**Step 2**: Check browser console
```
F12 → Console tab → Look for ✅/❌ messages
```

**Step 3**: Check these files in console output:
- Audio chunk messages (good = audio captured)
- "Response received" (good = API working)
- Error codes (401 = bad key, 429 = rate limit)

**Step 4**: Test microphone
- Windows: Settings → Sound → Input level test
- macOS: System Preferences → Sound → Input → Check input
- Linux: `pavucontrol` → Check input device

---

## 🎓 Learning Resources

### Understand the Technology:
- **Web Audio API**: https://developer.mozilla.org/en-US/docs/Web_API/Web_Audio_API
- **Deepgram API**: https://developers.deepgram.com/reference/transcription
- **React Basics**: https://react.dev/learn

### Setup Guides by OS:

**Windows**:
1. Install Node.js from nodejs.org
2. Open PowerShell
3. `npm install && npm run dev`

**macOS**:
1. Install Node.js (or `brew install node`)
2. Open Terminal
3. `npm install && npm run dev`

**Linux** (Ubuntu):
1. `sudo apt-get install nodejs npm`
2. `npm install && npm run dev`

---

## 📊 Performance Metrics

### Expected Performance:

| Metric | Expected | Good | Excellent |
|--------|----------|------|-----------|
| **Start time** | < 2 sec | < 1 sec | < 0.5 sec |
| **Recording start** | < 1 sec | < 0.5 sec | Instant |
| **Transcription** | 2-10 sec | 2-5 sec | < 2 sec |
| **Confidence** | > 0.6 | > 0.75 | > 0.9 |
| **Accuracy** | 85-90% | 90-95% | > 95% |

### Optimize Performance:
1. **Close other apps** (more RAM available)
2. **Faster internet** (API responds quicker)
3. **Quieter room** (better audio quality)
4. **Clear speech** (easier to transcribe)

---

## 🔄 Updates & Version

**Current Version**: 0.1.0
**Last Updated**: December 27, 2025
**Status**: ✅ Production Ready

### Check for Updates:
```bash
npm outdated
npm update
```

---

## 💻 For Developers

### Project Structure:
- **src/App.jsx** - Main React component
- **src/services/AudioCaptureService.js** - Microphone management
- **src/services/DeepgramService.js** - API integration
- **src/services/SystemCompatibilityChecker.js** - System detection
- **vite.config.js** - Build configuration

### Run in Development:
```bash
npm run dev          # Start dev server
npm run build        # Create production build
npm run preview      # Preview production build
npm run test         # Run tests (if configured)
```

### Build for Production:
```bash
npm run build
# Creates 'dist/' folder with optimized code
# Upload dist/ to your server
```

---

## 🎯 Next Steps

1. ✅ Run `node check-setup.js` to verify everything
2. ✅ Get Deepgram API key from console.deepgram.com
3. ✅ Start app: `npm run dev`
4. ✅ Open http://localhost:5173/
5. ✅ Enter API key and start recording
6. ✅ Enjoy! 🎤✨

---

## 📝 Checklist Before Using

- [ ] Node.js installed (version 20.19+ or 22.12+)
- [ ] npm installed
- [ ] `npm install` completed successfully
- [ ] Browser microphone permission granted
- [ ] Deepgram API key obtained
- [ ] `npm run dev` running without errors
- [ ] App loads on http://localhost:5173/
- [ ] Microphone works in system settings
- [ ] Internet connection is stable
- [ ] You've tested recording once

---

**Ready to start?** Run `npm run dev` and open http://localhost:5173/ 🎤

**Questions?** Check the troubleshooting section above or review the detailed guides in the documentation folder.

**Happy transcribing!** ✨
