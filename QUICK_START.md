# Quick Start - Voice to Text System ⚡

**Running Application**: http://localhost:5173/  
**Status**: ✅ **READY TO USE**

---

## 30-Second Quick Start

### 1. Start Server
```bash
cd "c:\Users\vidya\OneDrive\Desktop\project"
npm run dev
```
✅ Server runs at http://localhost:5173/

### 2. Get API Key
- Go to https://console.deepgram.com
- Sign up (free tier available)
- Create API key
- Copy full key

### 3. Configure App
- Paste API key in input
- Click "Set API Key"
- Allow microphone permission

### 4. Record
- Click "🎤 Start Recording"
- Speak clearly (2-5 seconds)
- Click "⏹️ Stop Recording"
- **✅ Text appears!**

---

## Two Ways to Record

### Button Click
```
1. Click "🎤 Start Recording"
2. Speak
3. Click "⏹️ Stop Recording"
4. ✅ Text appears
```

### Keyboard (Ctrl+Space)
```
1. Hold Ctrl+Space
2. Speak
3. Release Space
4. ✅ Text appears
```

---

## Real-Time Feedback During Recording

```
⏱️ Timer          → Shows seconds elapsed
📊 Audio Level    → Visual bar (Green/Yellow/Red)
  ├─ Green   → Good level
  ├─ Yellow  → Ideal level
  └─ Red     → Very loud

🔊 Hints:
  ├─ 🔇 Speak louder
  ├─ 🔈 Good level
  ├─ 🔊 Great! Keep speaking
  └─ 📢 Strong signal
```

---

## What You'll See

### During Recording:
```
🎤 RECORDING
⏱️ 3s
📊 [========    ] 45%
🔊 Great! Keep speaking
```

### After Recording:
```
🔄 Processing audio...
🔄 Transcribing audio...
✅ Transcription successful!

OUTPUT:
"Your transcribed text appears here"
Confidence: 97.5%
```

---

## Troubleshooting

### No text appears?
- [ ] Is audio being recorded? (check level bar moves)
- [ ] Is API key valid? (check https://console.deepgram.com)
- [ ] Did you speak loud enough? (watch level hints)
- [ ] Did you record long enough? (minimum 1 second)

### Audio level bar not moving?
- [ ] Is microphone plugged in?
- [ ] Is microphone muted? (check device)
- [ ] Does browser have permission? (click 🔒 in address bar)

### Wrong transcription?
- [ ] Speak more clearly
- [ ] Reduce background noise
- [ ] Record longer audio
- [ ] Use normal volume

---

## Best Practices

✅ **DO:**
- Speak clearly at normal volume
- Use quiet environment
- Record 2-5+ seconds
- Complete sentences
- Test microphone first

❌ **DON'T:**
- Whisper or speak too quietly
- Record in noisy places
- Record very short clips (< 1 sec)
- Single words only
- Shout into microphone

---

## Console Tips (F12 → Console)

Look for these success messages:
```
✅ Recording started successfully
✅ Recording stopped. Blob size: XXXX bytes
✅ Transcription successful! Confidence: XX%
```

Look for errors:
```
❌ Microphone access was denied
❌ No audio data recorded
❌ Invalid Deepgram API key
❌ Network error
```

---

## Keyboard Shortcuts

| Action | Key |
|--------|-----|
| **Start Recording** | Ctrl+Space (hold) |
| **Stop Recording** | Release Space |
| **Alternative** | Alt+Space (hold) |
| **Copy Text** | Click "📋 Copy" |
| **Clear Text** | Click "🗑️ Clear" |

---

## Expected Results

| Scenario | Time | Confidence |
|----------|------|-----------|
| Simple words | 1-5s | 95%+ |
| Normal speech | 5-10s | 98%+ |
| Accented speech | 5-10s | 90-95% |
| Technical terms | 5-10s | 90-95% |

---

## Got Issues? Check This Order

1. ✅ Microphone connected?
2. ✅ API key valid?
3. ✅ Browser permission given?
4. ✅ Internet working?
5. ✅ Audio loud enough?
6. ✅ Recording long enough?
7. ✅ Check browser console (F12)

---

**System Ready** ✅  
**Happy Recording!** 🎤🎉

See [VOICE_ANALYZER_VERIFICATION.md](VOICE_ANALYZER_VERIFICATION.md) for detailed info.
