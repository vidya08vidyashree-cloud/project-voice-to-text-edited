# 🚀 Quick Start Guide - Wispr Flow

Get up and running in 5 minutes!

---

## ⚡ 5-Minute Setup

### 1. Check Node.js (30 seconds)
```bash
node --version
# Should show: v20.19.0 or higher
```

❌ **If version is lower**: Download Node.js from https://nodejs.org/ and install it.

### 2. Install & Run (2 minutes)
```bash
cd "c:\Users\vidya\OneDrive\Desktop\project"
npm install
npm run dev
```

✅ **Expected result**: 
```
VITE v7.3.0  ready in 2290 ms
Local: http://localhost:5173/
```

### 3. Open Browser (30 seconds)
Click this link: **http://localhost:5173/**

You should see the Wispr Flow app!

### 4. Get API Key (1 minute)
1. Go to: https://console.deepgram.com
2. Sign up or log in
3. Click "Create API Key"
4. Copy your key

### 5. Enter API Key (30 seconds)
1. Paste your Deepgram API key into the app
2. Click "Set API Key"
3. ✅ You're ready to record!

---

## 🎤 Using the App

### Record → Transcribe → Copy

```
1. Click "🎤 Start Recording"
2. Speak clearly into your microphone
3. Click "⏹️ Stop Recording"
4. Wait 2-10 seconds for transcription
5. Click "📋 Copy" to copy the text
```

---

## 🔴 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Node.js version too old" | Download from https://nodejs.org/ v20.19+ |
| "npm command not found" | Restart terminal after Node.js install |
| "npm install fails" | Delete `node_modules` folder and try again |
| "Port 5173 in use" | Run `npm run dev -- --port 3000` |
| "Microphone denied" | Check browser permissions for localhost:5173 |
| "Invalid API key" | Get new key from https://console.deepgram.com |
| "No transcription" | Speak clearly, ensure 2+ seconds of audio |

---

## 📚 Full Documentation

- **Setup & Requirements**: Read [README.md](./README.md)
- **Detailed Troubleshooting**: Read [TESTING_GUIDE.md](./TESTING_GUIDE.md)

---

## 🎯 Next Steps

✅ App is running  
✅ API key is set  
✅ Ready to transcribe!

**Tip**: Open browser console (F12) to see debug logs while recording.

---

Enjoy transcribing! 🎉
