# 📊 Wispr Flow - Complete Setup & Operations Flow

Visual guide showing the entire process from requirements to operation.

---

## 🎯 Setup Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    START HERE                               │
│              (You have this file open)                       │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
        ┌──────────────────────────────┐
        │ Step 1: Check Requirements   │
        │ - Windows 10+/macOS/Linux    │
        │ - 4GB RAM, Microphone        │
        │ - Internet (2+ Mbps)         │
        └──────────┬───────────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ Step 2: Install Node.js      │
        │ - Download v20.19+           │
        │ - Run installer              │
        │ - Verify: node --version     │
        └──────────┬───────────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ Step 3: Navigate & Install   │
        │ cd project folder            │
        │ npm install                  │
        └──────────┬───────────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ Step 4: Start Server         │
        │ npm run dev                  │
        │ Open: localhost:5173         │
        └──────────┬───────────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ Step 5: Get API Key          │
        │ - Sign up: deepgram.com      │
        │ - Create API key             │
        │ - Copy key (keep safe!)      │
        └──────────┬───────────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ Step 6: Configure App        │
        │ - Paste API key in input     │
        │ - Click "Set API Key"        │
        │ - Confirm success message    │
        └──────────┬───────────────────┘
                   ↓
        ┌──────────────────────────────┐
        │ ✅ APP IS READY              │
        │ You can now record!          │
        └──────────────────────────────┘
```

---

## 🎤 Recording & Transcription Flow

```
USER INTERACTION:
┌─────────────────────────────────────────────────────────────┐
│ 1. Click "🎤 Start Recording"                               │
└────────┬────────────────────────────────────────────────────┘
         ↓
         
SYSTEM PROCESSING:
┌──────────────────────────────────┐
│ • Request microphone permission  │
│ • Initialize audio capture       │
│ • Start recording audio chunks   │
└────────┬────────────────────────┘
         ↓
         
USER ACTION:
┌──────────────────────────────────┐
│ 2. Speak clearly for 2-30 sec    │
│    (Minimal background noise)    │
└────────┬────────────────────────┘
         ↓
         
USER ACTION:
┌──────────────────────────────────┐
│ 3. Click "⏹️ Stop Recording"      │
└────────┬────────────────────────┘
         ↓
         
SYSTEM PROCESSING:
┌──────────────────────────────────────┐
│ • Stop capturing audio               │
│ • Combine audio chunks into blob     │
│ • Validate audio data (~100KB+)      │
│ • Display "Processing audio..."      │
└────────┬────────────────────────────┘
         ↓
         
API COMMUNICATION:
┌──────────────────────────────────────┐
│ • Send audio blob to Deepgram        │
│ • Include: API key, audio format     │
│ • Display "Transcribing audio..."    │
│ • Wait for API response (2-10 sec)   │
└────────┬────────────────────────────┘
         ↓
         
RESULT:
┌──────────────────────────────────────┐
│ • Display transcribed text           │
│ • Show confidence score              │
│ • Enable Copy/Clear buttons          │
└────────┬────────────────────────────┘
         ↓
         
USER OPTIONS:
┌──────────────────────────────────────┐
│ • 📋 Copy - Copy text to clipboard   │
│ • 🗑️ Clear - Delete text             │
│ • Edit - Manually edit text          │
│ • Record Again - Start new recording │
└──────────────────────────────────────┘
```

---

## 📁 Project File Structure

```
project/
│
├── 📄 README.md ......................... Main documentation
├── 📄 QUICKSTART.md ..................... 5-minute setup
├── 📄 SETUP_REQUIREMENTS.md ............. System verification
├── 📄 TESTING_GUIDE.md .................. Troubleshooting
├── 📄 DOCUMENTATION.md .................. This index file
│
├── 📦 package.json ...................... Dependencies list
├── ⚙️  vite.config.js ................... Build configuration
├── 📄 index.html ........................ HTML entry point
│
├── 📁 src/
│   ├── 📄 main.jsx ...................... React entry point
│   ├── 📄 App.jsx ....................... Main UI component
│   ├── 🎨 App.css ....................... Styling
│   │
│   └── 📁 services/
│       ├── 🔊 AudioCaptureService.js ... Microphone recording
│       └── 📡 DeepgramService.js ....... API integration
│
├── 📁 public/ ........................... Static assets
│
└── 📁 node_modules/ ..................... Dependencies (auto)
```

---

## 🔄 Technology Stack Flow

```
┌──────────────────────────┐
│   Web Browser            │
│  (Chrome/Firefox/Edge)   │
└────────────┬─────────────┘
             ↓
      ┌─────────────┐
      │   React     │ ← UI Components
      │   (18.2)    │
      └────────┬────┘
               ↓
      ┌─────────────────────┐
      │  Vite Bundler       │ ← Build Tool
      │  (7.3)              │
      └────────┬────────────┘
               ↓
      ┌──────────────────────────┐
      │  Audio Capture Service   │ ← Recording
      │  (Web Audio API)         │
      └────────┬─────────────────┘
               ↓
      ┌──────────────────────────┐
      │  MediaRecorder API       │ ← Audio Format
      │  (WebM/MP4/Opus)         │
      └────────┬─────────────────┘
               ↓
      ┌──────────────────────────┐
      │  Deepgram Service        │ ← API Integration
      │  (REST API)              │
      └────────┬─────────────────┘
               ↓
      ┌──────────────────────────┐
      │  Deepgram API Server     │ ← Cloud
      │  (Nova-2 Model)          │
      └────────┬─────────────────┘
               ↓
      ┌──────────────────────────┐
      │  Transcribed Text        │ ← Result
      │  (Displayed in UI)       │
      └──────────────────────────┘
```

---

## 🔑 Key Files & Their Purpose

### Core Application Files

| File | Purpose | Language |
|------|---------|----------|
| `App.jsx` | Main UI, state management, recording flow | JavaScript/JSX |
| `App.css` | Styling, animations, layout | CSS |
| `main.jsx` | React app initialization | JavaScript |

### Service Files

| File | Purpose | Key Functions |
|------|---------|----------------|
| `AudioCaptureService.js` | Microphone recording | `startRecording()`, `stopRecording()` |
| `DeepgramService.js` | API integration | `transcribeAudio()` |

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Project metadata, dependencies, scripts |
| `vite.config.js` | Build tool configuration |
| `index.html` | HTML entry point |

### Documentation Files

| File | Contains |
|------|----------|
| `README.md` | Complete setup & usage guide |
| `QUICKSTART.md` | 5-minute fast start |
| `SETUP_REQUIREMENTS.md` | System verification |
| `TESTING_GUIDE.md` | Troubleshooting |
| `DOCUMENTATION.md` | Guide index |

---

## ✅ Verification Checklist by Stage

### Pre-Installation
- [ ] Windows 10+/macOS 10.12+/Linux (Ubuntu 18.04+)
- [ ] At least 4 GB RAM
- [ ] Microphone detected and working
- [ ] Internet connection (2+ Mbps)
- [ ] Compatible browser installed

### Installation
- [ ] Downloaded Node.js 20.19+
- [ ] Node.js installed successfully
- [ ] Command: `node --version` works
- [ ] Command: `npm --version` works
- [ ] npm version 10+

### Setup
- [ ] Navigated to project directory
- [ ] Ran `npm install` successfully
- [ ] No errors during dependency installation
- [ ] `node_modules` folder created

### Server Launch
- [ ] Ran `npm run dev` successfully
- [ ] Server shows "ready" message
- [ ] Browser opens or manual URL works
- [ ] App displays without errors

### Configuration
- [ ] Deepgram account created
- [ ] API key obtained and copied
- [ ] Pasted API key into app
- [ ] "Set API Key" button clicked
- [ ] Success message displayed

### Operation
- [ ] Microphone permission granted
- [ ] "Start Recording" button works
- [ ] Recording indicator appears
- [ ] "Stop Recording" button appears when recording
- [ ] Audio is captured (check console logs)
- [ ] Transcription completes
- [ ] Text is displayed correctly

---

## 🆘 Troubleshooting Decision Tree

```
┌─ Is Node.js installed?
│  ├─ No  → Install from nodejs.org
│  └─ Yes → Check version 20.19+
│           ├─ No  → Update Node.js
│           └─ Yes → Continue
│
├─ Does npm install work?
│  ├─ No  → Check internet, delete node_modules
│  └─ Yes → Continue
│
├─ Does npm run dev work?
│  ├─ No  → Port 5173 in use? Try --port 3000
│  └─ Yes → Continue
│
├─ Does browser load app?
│  ├─ No  → Check localhost:5173
│  └─ Yes → Continue
│
├─ Can you set API key?
│  ├─ No  → Check key is valid, try new one
│  └─ Yes → Continue
│
├─ Can you start recording?
│  ├─ No  → Check microphone permissions in browser
│  └─ Yes → Continue
│
├─ Does recording stop properly?
│  ├─ No  → Check browser console for errors
│  └─ Yes → Continue
│
├─ Does transcription work?
│  ├─ No  → Check: audio quality, API key, internet speed
│  └─ Yes → ✅ Everything works!
│
└─ Check TESTING_GUIDE.md for specific errors
```

---

## 🚀 Performance Metrics (Expected)

| Task | Expected Time |
|------|----------------|
| Node.js installation | 2-3 minutes |
| npm install | 1-3 minutes |
| Starting dev server | 5-10 seconds |
| App load in browser | 2-5 seconds |
| Microphone permission request | 1-2 seconds |
| Recording start | 0.5-1 second |
| Recording 10 seconds | 10 seconds + system time |
| API request | 2-10 seconds |
| Text display | Immediate |

---

## 💾 Storage & Network Requirements

### Disk Space
- `node_modules`: ~400-500 MB
- Project files: ~2-5 MB
- Cache: ~50-100 MB
- **Total**: ~500 MB minimum

### Network
- Initial setup (npm install): 50-100 MB
- Per transcription: 100 KB - 5 MB (depends on audio)
- API calls: Deepgram server must be reachable

### Audio Recording
- 10 seconds of audio: ~100-200 KB
- 30 seconds of audio: ~300-600 KB
- Typical Deepgram request: < 5 MB

---

## 🔒 Security Flow

```
User Input (API Key)
       ↓
   [HTTPS]
       ↓
Browser Memory (Temporarily)
       ↓
   [Encrypted POST]
       ↓
Deepgram Server
       ↓
Response (Transcribed Text)
       ↓
Display in Browser
       ↓
User can Copy/Edit/Save

🔐 Security Measures:
• API key never stored locally
• API key only sent to Deepgram over HTTPS
• No tracking or logging
• Audio processed only for transcription
```

---

## 📞 Support Matrix

| Issue Type | Document | Time |
|------------|----------|------|
| Quick start | QUICKSTART.md | 5 min |
| Setup help | README.md + SETUP_REQUIREMENTS.md | 20 min |
| API key issues | README.md API Key section | 5 min |
| Recording issues | TESTING_GUIDE.md | 15 min |
| Technical details | README.md Architecture | 10 min |
| Browser issues | SETUP_REQUIREMENTS.md Browser section | 10 min |

---

## 📝 Notes

- All commands shown are for Command Prompt/Terminal
- Paths shown are for Windows; adjust for your OS
- API key from Deepgram is required (free tier available)
- Microphone must be allowed in browser settings
- Internet connection must be stable during recording

---

**Document Version**: 1.0  
**Last Updated**: December 24, 2025

For detailed information, see the individual documentation files.
