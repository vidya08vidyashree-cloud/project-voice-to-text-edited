# Wispr Flow - Voice to Text Application

A modern AI-powered voice-to-text application that converts speech to text using Deepgram's speech recognition API.

---

## 📋 System Requirements

### Hardware Requirements
- **Processor**: Intel Core i5 or equivalent (or better)
- **RAM**: Minimum 4 GB (8 GB recommended)
- **Microphone**: USB or built-in microphone
- **Internet**: Stable connection with at least 2 Mbps bandwidth

### Operating System
- Windows 10 or later
- macOS 10.12 or later
- Linux (Ubuntu 18.04 or later)

### Browser Support
- **Chrome**: Version 90 or later
- **Firefox**: Version 88 or later
- **Edge**: Version 90 or later
- **Safari**: Version 14 or later

⚠️ **Note**: Internet Explorer is NOT supported

---

## 🔧 Software Requirements

### Required
1. **Node.js**: Version 20.19 or later (or 22.12+)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm**: Version 10 or later (comes with Node.js)
   - Verify installation: `npm --version`

3. **Deepgram API Key**
   - Sign up at: https://console.deepgram.com
   - Create an API key with transcription permissions
   - Keep your API key secure and never share it

### Optional
- **Git**: For version control (optional)
- **VS Code**: Recommended code editor (optional)

---

## 📦 Installation Steps

### Step 1: Check Node.js Version
Open your terminal/command prompt and verify you have the correct Node.js version:

```bash
node --version
# Should output: v20.19.0 or higher
```

**If your version is too old:**
1. Go to https://nodejs.org/
2. Download Node.js 20.19+ or 22.12+
3. Install it and restart your terminal

### Step 2: Navigate to Project Directory
```bash
cd "c:\Users\vidya\OneDrive\Desktop\project"
```

### Step 3: Install Dependencies
```bash
npm install
```

This will install all required packages:
- React 18.2
- Vite 7.3
- Other development dependencies

Expected output: `added X packages in X seconds`

### Step 4: Verify Installation
```bash
npm list react react-dom vite
```

You should see version numbers without errors.

---

## 🚀 Running the Project

### Start Development Server
```bash
npm run dev
```

**Expected output:**
```
> wispr-flow@0.1.0 dev
> vite

  VITE v7.3.0  ready in 2290 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 5: Open in Browser
Click on the URL or manually open: `http://localhost:5173/`

You should see the Wispr Flow application with:
- A title: "Wispr Flow"
- A subtitle: "Voice to Text Transcription"
- An input field for API key
- A "Set API Key" button

---

## 🔑 API Key Configuration

### Getting Your Deepgram API Key

1. **Sign Up/Login**
   - Go to https://console.deepgram.com
   - Create an account or log in

2. **Create API Key**
   - Navigate to "API Keys" section
   - Click "Create API Key"
   - Give it a name (e.g., "Wispr Flow")
   - Ensure "Transcription" permissions are enabled

3. **Copy Your Key**
   - Copy the generated API key
   - Keep it in a safe place

### Setting Up in the App

1. Open the Wispr Flow app at `http://localhost:5173/`
2. In the password field, paste your Deepgram API key
3. Click "Set API Key"
4. You're ready to use the app!

⚠️ **Security Warning:**
- Never share your API key
- Never commit API keys to version control
- Each API key is unique to your account
- If compromised, regenerate it immediately from Deepgram console

---

## 📖 Usage Guide

### Recording Voice
1. **Start Recording**
   - Click the "🎤 Start Recording" button
   - You should see "Recording..." indicator
   - You'll notice the button changes to "⏹️ Stop Recording"

2. **Speak Clearly**
   - Speak at normal volume (not too quiet)
   - Minimize background noise
   - Record at least 2-3 seconds of speech

3. **Stop Recording**
   - Click the "⏹️ Stop Recording" button
   - Wait for "Processing audio..." message
   - Wait for "Transcribing audio..." message
   - Your transcript will appear in 2-10 seconds

### Managing Text
- **Copy**: Click "📋 Copy" to copy text to clipboard
- **Clear**: Click "🗑️ Clear" to delete the text
- **Edit**: Click in the text area to edit manually
- **Change API Key**: Click "Change API Key" button to use a different key

---

## ⚙️ Build & Deploy

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Build
```bash
npm run preview
```

This serves the production build locally for testing.

### Deploy
The `dist/` folder contains static files ready for deployment to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

---

## 🐛 Troubleshooting

### Issue: "Vite requires Node.js version 20.19+"
**Solution:**
```bash
# Check your version
node --version

# If too old, upgrade:
# Visit https://nodejs.org/ and install latest LTS version
```

### Issue: "npm command not found"
**Solution:**
1. Reinstall Node.js from https://nodejs.org/
2. Restart your terminal/command prompt
3. Verify: `npm --version`

### Issue: "Port 5173 already in use"
**Solution:**
```bash
# Use a different port
npm run dev -- --port 3000

# Then open http://localhost:3000
```

### Issue: "Cannot find module errors"
**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall everything
npm install

# Run again
npm run dev
```

### Issue: "Microphone access denied"
**Solution:**
1. Check browser permissions (Chrome > Settings > Privacy > Microphone)
2. Grant permission to localhost:5173
3. Refresh the browser
4. Try again

### Issue: "Invalid Deepgram API key"
**Solution:**
1. Verify your API key is correct
2. Check it hasn't expired at https://console.deepgram.com
3. Create a new API key if needed
4. Click "Change API Key" and enter the new one

### Issue: "No transcription results"
**Solution:**
1. Ensure audio was recorded (check "Recording stopped. Blob size" in console)
2. Speak more clearly
3. Ensure minimal background noise
4. Try again with longer audio (5+ seconds)

**For detailed troubleshooting, see [TESTING_GUIDE.md](./TESTING_GUIDE.md)**

---

## 📁 Project Structure

```
project/
├── src/
│   ├── App.jsx                    # Main React component
│   ├── App.css                    # Application styling
│   ├── main.jsx                   # React entry point
│   └── services/
│       ├── AudioCaptureService.js # Audio recording logic
│       └── DeepgramService.js     # API integration
├── public/                        # Static assets
├── index.html                     # HTML entry point
├── package.json                   # Project dependencies
├── vite.config.js                # Vite configuration
├── README.md                      # This file
├── TESTING_GUIDE.md              # Detailed testing & troubleshooting
└── node_modules/                 # Dependencies (auto-generated)
```

---

## 🔄 Available npm Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run tests
npm run test
```

---

## 🌐 Features

- ✅ Real-time voice recording
- ✅ Automatic speech-to-text conversion
- ✅ Copy transcribed text
- ✅ Edit transcribed text
- ✅ Error handling and user feedback
- ✅ Status updates during processing
- ✅ Browser-based (no installation needed)
- ✅ Clean, intuitive interface

---

## 🛡️ Security Considerations

- API keys are never stored locally
- API keys are only sent to Deepgram servers
- No personal data is logged
- Audio is sent only to Deepgram API
- Use HTTPS in production
- Keep your API key confidential

---

## 📞 Support & Resources

### Documentation
- [Deepgram API Docs](https://developers.deepgram.com/)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

### Troubleshooting
- Check [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed troubleshooting
- Open browser console (F12) for debug logs
- Check Deepgram dashboard for API usage

---

## 📝 License

This project is provided as-is for educational and personal use.

---

## ✨ Version Info

- **App Version**: 0.1.0
- **React**: 18.2.0
- **Vite**: 7.3.0
- **Node.js Required**: 20.19+ or 22.12+

---

**Last Updated**: December 24, 2025

For more detailed information, see [TESTING_GUIDE.md](./TESTING_GUIDE.md)

- Extract transcribed text from API response
- Handle API errors gracefully
- Support for future real-time WebSocket implementation
- Confidence scoring for transcription quality assessment

**Key Methods:**
- `transcribeAudio(blob)`: Send audio to Deepgram and get transcription
- `startRealtimeTranscription()`: Initialize WebSocket for streaming results (future enhancement)
- `getAccessToken()`: Obtain temporary auth token for real-time connections

### UI Layer

**App.jsx** implements the main user interface with the following features:

1. **API Key Setup**
   - Initial configuration screen for Deepgram API key
   - Password input for security
   - Help text with link to Deepgram console

2. **Recording Interface**
   - Push-to-talk button (Start Recording)
   - Visual feedback when recording is active
   - Stop Recording button with loading states
   - Recording indicator with animation

3. **Transcription Display**
   - Editable textarea for transcribed text
   - Copy to clipboard functionality
   - Clear text button
   - Error message display

4. **State Management**
   - React hooks for local state (useState)
   - useRef for service instances (AudioCaptureService, DeepgramService)
   - useEffect for initialization

## Features Implemented

### Core Features
- ✅ **Push-to-Talk Interface**: Intuitive button-based voice recording
- ✅ **Microphone Access**: Proper permission handling with Web Audio API
- ✅ **Real-Time Audio Capture**: High-quality microphone input with optimization
- ✅ **Deepgram Integration**: Direct API integration for speech recognition
- ✅ **Text Display & Editing**: Editable textarea for transcribed content
- ✅ **Recording Controls**: Clear start/stop buttons with visual feedback
- ✅ **Error Handling**: Comprehensive error messages for user guidance

### Enhanced Features
- ✅ **Audio Optimization**: Echo cancellation, noise suppression, auto-gain control
- ✅ **Copy Functionality**: One-click copy to clipboard
- ✅ **API Key Management**: Secure setup and change API key
- ✅ **Responsive Design**: Mobile-friendly interface
- ✅ **Loading States**: User feedback during processing
- ✅ **Confidence Scoring**: Display transcription confidence from Deepgram

## Build & Run Instructions

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn package manager
- Deepgram API key (free tier available)

### Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Deepgram API Key**
   - Get a free API key from [console.deepgram.com](https://console.deepgram.com)
   - Start the development server and enter the key in the setup screen

3. **Development Server**
   ```bash
   npm run dev
   ```
   Access the app at `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```
   Optimized files output to the `dist/` directory

## API Integration

### Deepgram API Usage

The application uses Deepgram's REST API for transcription:

**Endpoint**: `POST https://api.deepgram.com/v1/listen`

**Parameters**:
- `model`: nova-2 (state-of-the-art accuracy)
- `smart_format`: true (formats numbers, punctuation automatically)
- Authentication: Bearer token in Authorization header

**Request Body**: Audio blob (webm/opus format)

**Response**: JSON with transcript and confidence score

## Audio Format

- **Codec**: Opus (webm container)
- **Sample Rate**: Auto-detected
- **Channels**: Mono
- **Chunk Interval**: 100ms (enables streaming for future real-time updates)

## Error Handling

The application handles the following error scenarios:

1. **Microphone Permission Denied**: Display user-friendly message
2. **API Errors**: Capture and display Deepgram error responses
3. **Network Issues**: Handle connection failures gracefully
4. **Missing API Key**: Prevent recording until key is configured
5. **Audio Capture Failures**: Inform user of hardware issues

## Known Limitations & Assumptions

1. **Browser Support**: Modern browsers with Web Audio API support (Chrome, Firefox, Safari, Edge)
2. **HTTPS Required**: Web Audio API requires secure context (HTTPS) in production
3. **API Key Security**: API key stored in client-side memory; refresh page to clear
4. **Audio Size**: Files larger than API limits may fail (typically 50MB for REST API)
5. **Language**: Configured for English; can be extended for other languages
6. **Real-Time Streaming**: Current implementation uses REST API; WebSocket implementation ready in DeepgramService

## Performance Considerations

- **Minimal Bundle**: Vite's tree-shaking and code splitting keeps the app lightweight
- **Chunked Audio**: 100ms intervals prevent memory bloat from long recordings
- **Service Separation**: Clear boundaries enable easy testing and optimization
- **Responsive UI**: CSS animations provide feedback without blocking interactions

## Future Enhancements

1. **Real-Time WebSocket Streaming**: Switch from REST API to WebSocket for live transcription
2. **Multi-Language Support**: Add language selection dropdown
3. **History**: Store and manage past transcriptions
4. **Desktop Integration**: Wrap with Tauri for native desktop application (as per original project spec)
5. **Audio Playback**: Review recordings before transcription
6. **Confidence Filtering**: Only insert high-confidence transcriptions automatically
7. **Keyboard Shortcuts**: Support push-to-talk via spacebar
8. **Export Formats**: Save transcriptions as PDF, DOCX, etc.

## Code Quality

The application follows best practices:
- **Single Responsibility**: Each service has one clear purpose
- **Error Boundaries**: Try-catch blocks protect against failures
- **Meaningful Names**: Variables and functions clearly describe their purpose
- **Comments**: Key logic includes explanatory comments
- **Responsive Design**: Mobile-first CSS approach
- **Accessibility**: Semantic HTML and proper ARIA labels

## Testing

To add tests, install a testing framework:

```bash
npm install --save-dev vitest @testing-library/react
```

Then create test files alongside services:
- `src/services/__tests__/AudioCaptureService.test.js`
- `src/services/__tests__/DeepgramService.test.js`

## License

MIT License - Feel free to use this project for educational and commercial purposes.

## Support

For issues or questions:
1. Check Deepgram's API documentation: https://developers.deepgram.com
2. Review error messages in the app for specific issues
3. Ensure microphone permissions are granted in browser settings
4. Verify API key is valid and has active credits
