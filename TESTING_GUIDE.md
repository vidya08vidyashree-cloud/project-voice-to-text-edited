# Wispr Flow - Testing & Troubleshooting Guide

## Prerequisites
- **Node.js**: Version 20.19+ or 22.12+
- **Deepgram API Key**: Get it from https://console.deepgram.com
- **Microphone**: Connected and working
- **Modern Browser**: Chrome, Firefox, or Edge (latest versions)

## Setup & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The app will open at `http://localhost:5173/`

### 3. Enter Your Deepgram API Key
1. Get your API key from https://console.deepgram.com
2. Click the password input field
3. Paste your API key
4. Click "Set API Key"

## How to Use

### Recording
1. Click **"Start Recording"** button
2. Speak clearly into your microphone
3. Click **"Stop Recording"** when done
4. Wait for transcription to complete

### Expected Flow
```
Start Recording → Recording... → Stop Recording → Processing audio... → Transcribing audio... → Result displayed
```

## Troubleshooting

### Issue: "Error accessing microphone: Microphone access was denied"
**Cause**: Browser microphone permission denied
**Fix**:
1. Check your browser's permission settings
2. Allow microphone access when prompted
3. Refresh the page and try again
4. Check browser console (F12) for details

### Issue: "Microphone is already in use by another application"
**Cause**: Another app is using the microphone
**Fix**:
1. Close other apps using microphone (Teams, Zoom, Discord, etc.)
2. Restart the browser
3. Try again

### Issue: "No microphone found"
**Cause**: Microphone not detected or disabled
**Fix**:
1. Check microphone is connected
2. Go to Settings > Privacy & Security > Microphone
3. Ensure microphone is enabled
4. Restart browser

### Issue: "Invalid Deepgram API key"
**Cause**: API key is invalid or expired
**Fix**:
1. Go to https://console.deepgram.com
2. Get a fresh API key
3. Click "Change API Key" button in the app
4. Enter the new key and set it

### Issue: "Access denied" (403 error)
**Cause**: API key doesn't have required permissions
**Fix**:
1. Log in to https://console.deepgram.com
2. Check your API key has "Transcription" permissions
3. If needed, create a new API key with full permissions
4. Update the app with the new key

### Issue: "No audio data recorded"
**Cause**: Audio recording failed
**Fix**:
1. Check microphone is working (test in system settings)
2. Check browser console for detailed error
3. Try re-granting microphone permissions
4. Refresh the page and try again

### Issue: "No transcription results found"
**Cause**: Audio was too quiet, silent, or not speech
**Fix**:
1. Check microphone volume is adequate
2. Speak more clearly and louder
3. Ensure background noise is minimal
4. Try recording at least 2-3 seconds of speech

### Issue: "Transcription request timed out"
**Cause**: API request took too long
**Fix**:
1. Check internet connection speed
2. Try with a shorter recording
3. Try again after a few seconds
4. Check if Deepgram service is down

## Browser Console Debugging

Press **F12** to open Developer Console and check for:

### Expected Logs
```
MediaRecorder created with mime type: audio/webm
Audio tracks: 1
Recording started
Audio chunk received: [size] bytes
Recording stopped. Blob size: [size] bytes Type: audio/webm
Starting transcription with audio type: audio/webm Size: [size] bytes
Response received. Status: 200 OK
Transcription response received
```

### Error Logs to Check
- "Recording error:" - Microphone issues
- "API Error response:" - Deepgram API issues
- "Transcription error:" - Network or parsing issues
- "Request aborted - timeout" - Request took too long

## Quick Test Checklist

- [ ] Can start recording
- [ ] Recording indicator appears
- [ ] Can see "Stop Recording" button
- [ ] Can stop recording
- [ ] See "Processing audio..." message
- [ ] See "Transcribing audio..." message
- [ ] Get transcribed text result
- [ ] Can copy text to clipboard
- [ ] Can clear text
- [ ] Error messages are helpful

## Performance Tips

1. **Keep recordings short** (5-30 seconds optimal)
2. **Speak clearly** with minimal background noise
3. **Use a good quality microphone** for best results
4. **Check internet connection** before recording
5. **Allow 2-5 seconds** for transcription to complete

## API Rate Limits

- Free tier: Limited API calls per month
- Check your Deepgram dashboard for usage
- If hitting limits, upgrade or wait for reset

## Still Having Issues?

1. **Check browser console** (F12) for detailed error messages
2. **Try a different browser** (Chrome, Firefox, Edge)
3. **Clear browser cache** and refresh
4. **Verify API key** from Deepgram console
5. **Test microphone** in system settings
6. **Check internet connection** speed and stability
