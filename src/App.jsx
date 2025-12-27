import React, { useState, useRef, useEffect } from 'react';
import { AudioCaptureService } from './services/AudioCaptureService';
import { DeepgramService } from './services/DeepgramService';
import SystemCompatibilityChecker from './services/SystemCompatibilityChecker';
import './App.css';

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [deepgramApiKey, setDeepgramApiKey] = useState('');
  const [apiKeySet, setApiKeySet] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [systemCompatibility, setSystemCompatibility] = useState(null);

  const audioCaptureRef = useRef(null);
  const deepgramRef = useRef(null);
  const pttActiveRef = useRef(false);
  const audioAnalyzerRef = useRef(null);
  const recordingTimerRef = useRef(null);

  // Check system compatibility on app load
  useEffect(() => {
    const checker = new SystemCompatibilityChecker();
    const compatibility = checker.check();
    setSystemCompatibility(compatibility);
    
    if (!compatibility.isSupported) {
      setError(`❌ Your system is not compatible. ${compatibility.summary}`);
    } else if (compatibility.warnings.length > 0) {
      console.warn('⚠️ System warnings:', compatibility.warnings);
    }
  }, []);

  // Initialize services when API key is set
  useEffect(() => {
    if (apiKeySet && deepgramApiKey) {
      audioCaptureRef.current = new AudioCaptureService();
      deepgramRef.current = new DeepgramService(deepgramApiKey);
    }
  }, [apiKeySet, deepgramApiKey]);

  const handleStartRecording = async () => {
    if (!apiKeySet) {
      setError('Please set your Deepgram API key first');
      return;
    }

    setError('');
    setIsLoading(true);
    setRecordingDuration(0);

    try {
      const result = await audioCaptureRef.current.startRecording();

      if (result.success) {
        setIsRecording(true);
        setError('');
        setIsLoading(false);
        
        // Start recording timer
        let seconds = 0;
        recordingTimerRef.current = setInterval(() => {
          seconds++;
          setRecordingDuration(seconds);
        }, 1000);
        
        // Start audio level monitoring for visual feedback
        if (audioCaptureRef.current.mediaStream) {
          startAudioLevelMonitoring(audioCaptureRef.current.mediaStream);
        }
      } else {
        setError(result.message);
        setIsLoading(false);
      }
    } catch (err) {
      console.error('Start recording error:', err);
      setError(`Error starting recording: ${err.message}`);
      setIsLoading(false);
    }
  };

  const startAudioLevelMonitoring = (mediaStream) => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamAudioSource(mediaStream);
      
      microphone.connect(analyser);
      analyser.smoothingTimeConstant = 0.8;
      analyser.fftSize = 256;
      
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      
      const updateLevel = () => {
        if (!isRecording) return;
        
        analyser.getByteFrequencyData(dataArray);
        
        // Calculate average frequency magnitude
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setAudioLevel(Math.min(100, (average / 255) * 150)); // Scale to 0-100
        
        requestAnimationFrame(updateLevel);
      };
      
      audioAnalyzerRef.current = { audioContext, analyser };
      updateLevel();
    } catch (err) {
      console.warn('Audio level monitoring not available:', err.message);
    }
  };

  const handleStopRecording = async () => {
    // Clear recording timer
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }

    // Clear audio analyzer
    if (audioAnalyzerRef.current) {
      audioAnalyzerRef.current.audioContext.close();
      audioAnalyzerRef.current = null;
    }

    setAudioLevel(0);
    setIsLoading(true);
    setError(''); // Clear previous errors
    setTranscribedText('🔄 Processing audio...'); // Show processing status

    try {
      const result = await audioCaptureRef.current.stopRecording();

      if (!result.success) {
        setError(result.message);
        setTranscribedText('');
        setIsRecording(false);
        setIsLoading(false);
        return;
      }

      if (!result.blob) {
        setError('No audio data captured. Please try again with clearer speech.');
        setTranscribedText('');
        setIsRecording(false);
        setIsLoading(false);
        return;
      }

      // Validate minimum audio duration
      if (recordingDuration < 1) {
        setError('Recording too short. Please record for at least 1-2 seconds.');
        setTranscribedText('');
        setIsRecording(false);
        setIsLoading(false);
        return;
      }

      // Show transcription in progress
      setTranscribedText('🔄 Transcribing audio...');

      // Transcribe the audio
      console.log('Sending audio blob to Deepgram. Size:', result.blob.size, 'Duration:', recordingDuration, 'seconds');
      const transcriptionResult = await deepgramRef.current.transcribeAudio(
        result.blob
      );

      if (transcriptionResult.success) {
        const transcript = transcriptionResult.transcript || '(No speech detected)';
        const confidence = transcriptionResult.confidence || 0;
        
        setTranscribedText(transcript);
        setError(''); // Clear any errors
        
        // Show confidence in console
        console.log('✅ Transcription successful! Confidence:', (confidence * 100).toFixed(1) + '%');
      } else {
        console.error('Transcription failed:', transcriptionResult.message);
        setError(transcriptionResult.message);
        setTranscribedText('');
      }
    } catch (err) {
      console.error('Recording error:', err);
      setError(`Unexpected error: ${err.message}`);
      setTranscribedText('');
    } finally {
      setIsRecording(false);
      setIsLoading(false);
    }
  };

  const handleSetApiKey = (e) => {
    e.preventDefault();
    if (!deepgramApiKey.trim()) {
      setError('Please enter a valid API key');
      return;
    }
    setApiKeySet(true);
    setError('');
  };

  const handleClearText = () => {
    setTranscribedText('');
    setError('');
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(transcribedText);
    alert('Text copied to clipboard!');
  };

  // Global Push-To-Talk handlers: Ctrl+Space or Alt+Space to start, release to stop
  // Only runs once on mount - handlers use current function refs via closures
  useEffect(() => {
    const onKeyDown = (e) => {
      try {
        // Only trigger on Ctrl+Space or Alt+Space, not regular Space
        if (e.code === 'Space' && (e.ctrlKey || e.altKey)) {
          // Prevent browser default (e.g., Space scrolling)
          e.preventDefault();
          
          if (e.repeat) return; // ignore auto-repeat
          if (pttActiveRef.current) return; // already recording
          if (!apiKeySet) return; // API key not set
          
          pttActiveRef.current = true;
          handleStartRecording();
        }
      } catch (err) {
        console.error('PTT keydown handler error:', err);
      }
    };

    const onKeyUp = (e) => {
      try {
        if (e.code === 'Space' && pttActiveRef.current) {
          e.preventDefault();
          pttActiveRef.current = false;
          handleStopRecording();
        }
      } catch (err) {
        console.error('PTT keyup handler error:', err);
      }
    };

    // Only attach listeners if API key is configured
    if (apiKeySet) {
      window.addEventListener('keydown', onKeyDown, true);
      window.addEventListener('keyup', onKeyUp, true);

      return () => {
        window.removeEventListener('keydown', onKeyDown, true);
        window.removeEventListener('keyup', onKeyUp, true);
      };
    }
  }, [apiKeySet]);

  if (!apiKeySet) {
    return (
      <div className="app">
        <div className="container">
          <div className="setup-container">
            <h1>Wispr Flow</h1>
            <p className="subtitle">Voice to Text Transcription</p>
            <form onSubmit={handleSetApiKey} className="api-key-form">
              <input
                type="password"
                placeholder="Enter your Deepgram API Key"
                value={deepgramApiKey}
                onChange={(e) => setDeepgramApiKey(e.target.value)}
                className="api-key-input"
              />
              <button type="submit" className="btn btn-primary">
                Set API Key
              </button>
            </form>
            {error && <div className="error-message">{error}</div>}
            <p className="help-text">
              Get your Deepgram API key from{' '}
              <a href="https://console.deepgram.com" target="_blank" rel="noreferrer">
                console.deepgram.com
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>Wispr Flow</h1>
          <p className="subtitle">Voice to Text Transcription</p>
        </div>

        <div className="main-content">
          <div className="recording-section">
            <div className={`recording-button-wrapper ${isRecording ? 'recording' : ''}`}>
              {!isRecording ? (
                <button
                  className="btn btn-record btn-primary"
                  onClick={handleStartRecording}
                  disabled={isLoading}
                >
                  <span className="icon">🎤</span>
                  <span>{isLoading ? 'Starting...' : 'Start Recording'}</span>
                </button>
              ) : (
                <button
                  className="btn btn-stop btn-danger"
                  onClick={handleStopRecording}
                  disabled={isLoading}
                >
                  <span className="icon">⏹️</span>
                  <span>{isLoading ? 'Processing...' : 'Stop Recording'}</span>
                </button>
              )}
            </div>

            {isRecording && (
              <div className="recording-status">
                <div className="recording-indicator">🔴 Recording...</div>
                <div className="recording-info">
                  <div className="duration">⏱️ {recordingDuration}s</div>
                  <div className="audio-level-container">
                    <div className="audio-level-bar" style={{ width: `${audioLevel}%` }}></div>
                  </div>
                  <div className="audio-hint">
                    {audioLevel < 10 && '🔇 Speak louder...'}
                    {audioLevel >= 10 && audioLevel < 30 && '🔈 Good level'}
                    {audioLevel >= 30 && audioLevel < 70 && '🔊 Great! Keep speaking'}
                    {audioLevel >= 70 && '📢 Strong signal'}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="transcription-section">
            <div className="text-output">
              <h2>Transcribed Text</h2>
              <textarea
                className="output-textarea"
                value={transcribedText}
                onChange={(e) => setTranscribedText(e.target.value)}
                placeholder="Your transcribed text will appear here..."
                readOnly={false}
              />
            </div>

            {transcribedText && (
              <div className="action-buttons">
                <button className="btn btn-secondary" onClick={handleCopyToClipboard}>
                  📋 Copy
                </button>
                <button className="btn btn-secondary" onClick={handleClearText}>
                  🗑️ Clear
                </button>
              </div>
            )}
          </div>

          {error && <div className="error-message">{error}</div>}
        </div>

        <div className="footer">
          <button
            className="btn btn-small"
            onClick={() => {
              setApiKeySet(false);
              setDeepgramApiKey('');
              setTranscribedText('');
              setError('');
            }}
          >
            Change API Key
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
