/**
 * Audio Capture Service
 * Handles microphone access and audio recording with proper permission handling
 */

export class AudioCaptureService {
  constructor() {
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.isRecording = false;
  }

  /**
   * Request microphone permission and initialize audio stream
   * Uses adaptive constraints based on browser and OS
   */
  async startRecording() {
    try {
      // Check if getUserMedia is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return {
          success: false,
          message: 'Your browser does not support audio recording. Please use Chrome, Firefox, or Edge.',
        };
      }

      // Detect if on macOS for special handling
      const isMacOS = navigator.userAgent.toLowerCase().includes('mac');
      const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');

      // Use adaptive constraints based on browser and OS
      let constraints = {
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: { ideal: 1 },
          sampleRate: { ideal: 16000 },
        },
      };

      // Firefox sometimes has issues with strict constraints
      if (isFirefox) {
        constraints = {
          audio: {
            echoCancellation: { ideal: true },
            noiseSuppression: { ideal: true },
            autoGainControl: { ideal: true },
          },
        };
        console.log('⚠️ Firefox detected: Using relaxed audio constraints');
      }

      // macOS Safari has limited constraint support
      if (isMacOS) {
        constraints = {
          audio: {
            echoCancellation: true,
          },
        };
        console.log('⚠️ macOS detected: Using macOS-compatible constraints');
      }

      console.log('📋 Requesting microphone access with constraints:', constraints);
      
      try {
        this.mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      } catch (error) {
        // If constraints fail, try with just audio: true
        console.warn('⚠️ Constraints failed, trying with basic audio constraint:', error.message);
        this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }

      console.log('✅ Microphone access granted');

      // Determine the best supported MIME type
      let mimeType = '';
      const mimeTypesInOrder = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4;codecs=mp4a.40.2',
        'audio/mpeg',
        'audio/wav',
      ];

      for (const type of mimeTypesInOrder) {
        if (MediaRecorder.isTypeSupported(type)) {
          mimeType = type;
          console.log('✅ Supported MIME type found:', mimeType);
          break;
        }
      }

      if (!mimeType) {
        console.warn('⚠️ No standard MIME type supported, using browser default');
      }

      // Create MediaRecorder instance
      const options = mimeType ? { mimeType } : {};
      
      try {
        this.mediaRecorder = new MediaRecorder(this.mediaStream, options);
      } catch (error) {
        console.warn('⚠️ MediaRecorder options failed, trying without options:', error.message);
        this.mediaRecorder = new MediaRecorder(this.mediaStream);
      }

      this.mimeType = mimeType || this.mediaRecorder.mimeType;

      console.log('✅ MediaRecorder created');
      console.log('  MIME type:', this.mimeType);
      console.log('  Audio tracks:', this.mediaStream.getAudioTracks().length);
      
      const audioTrack = this.mediaStream.getAudioTracks()[0];
      if (audioTrack) {
        console.log('  Audio settings:', {
          enabled: audioTrack.enabled,
          kind: audioTrack.kind,
          readyState: audioTrack.readyState,
        });
      }

      this.audioChunks = [];
      let chunkCount = 0;
      let totalBytes = 0;

      // Collect audio chunks as they become available
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunkCount++;
          totalBytes += event.data.size;
          console.log(`  🔊 Chunk ${chunkCount}: ${event.data.size} bytes`);
          this.audioChunks.push(event.data);
        }
      };

      // Start recording with timeslice
      this.mediaRecorder.start(100);
      this.isRecording = true;

      console.log('✅ Recording started successfully');
      return { success: true, message: 'Recording started' };
    } catch (error) {
      console.error('❌ Recording initialization error:', error);
      console.error('  Error name:', error.name);
      console.error('  Error message:', error.message);
      
      let errorMessage = error.message;
      if (error.name === 'NotAllowedError') {
        errorMessage = 'Microphone access was denied. Please click allow when the browser asks for permission.';
      } else if (error.name === 'NotFoundError') {
        errorMessage = 'No microphone found. Please check your microphone connection.';
      } else if (error.name === 'NotReadableError') {
        errorMessage = 'Microphone is already in use by another application. Please close other apps using microphone.';
      } else if (error.name === 'SecurityError') {
        errorMessage = 'Security error. Make sure you\'re using HTTPS in production or localhost in development.';
      } else if (error.name === 'OverconstrainedError') {
        errorMessage = 'Your microphone does not support the required audio settings. Please try a different microphone.';
      }
      
      return {
        success: false,
        message: `❌ Microphone error: ${errorMessage}`,
      };
    }
  }
  /**
   * Stop recording and return audio blob
   */
  async stopRecording() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || !this.isRecording) {
        resolve({ success: false, message: 'No active recording' });
        return;
      }

      // Add a timeout in case onstop never fires
      const stopTimeout = setTimeout(() => {
        console.warn('⚠️ Recording stop timeout - resolving manually');
        this.isRecording = false;
        
        // Try to create blob from collected chunks as fallback
        if (this.audioChunks.length > 0) {
          const audioBlob = new Blob(this.audioChunks, {
            type: this.mimeType || 'audio/webm',
          });
          
          if (this.mediaStream) {
            this.mediaStream.getTracks().forEach((track) => track.stop());
          }
          
          console.log('⚠️ Using timeout fallback. Blob size:', audioBlob.size);
          
          if (audioBlob.size > 0) {
            resolve({
              success: true,
              blob: audioBlob,
              message: 'Recording stopped (timeout fallback)',
            });
            return;
          }
        }
        
        resolve({ 
          success: false, 
          message: 'Recording stop operation timed out and no audio was captured' 
        });
      }, 5000);

      this.mediaRecorder.onstop = () => {
        clearTimeout(stopTimeout);
        
        // Create blob from all collected audio chunks
        const audioBlob = new Blob(this.audioChunks, {
          type: this.mimeType || 'audio/webm',
        });
        
        console.log('═══════════════════════════════════════');
        console.log('✅ AUDIO CAPTURE COMPLETE:');
        console.log('  Blob Size:', audioBlob.size, 'bytes');
        console.log('  Blob Type:', audioBlob.type);
        console.log('  Total Chunks:', this.audioChunks.length);
        console.log('  Blob Size Check:', audioBlob.size > 0 ? '✅ Has data' : '❌ Empty');
        console.log('═══════════════════════════════════════');
        
        this.audioChunks = [];
        this.isRecording = false;

        // Stop all tracks in the media stream to release microphone
        if (this.mediaStream) {
          this.mediaStream.getTracks().forEach((track) => {
            console.log('Stopping audio track:', track.label, '| State:', track.readyState);
            track.stop();
          });
        }

        // Validate audio was actually recorded
        if (audioBlob.size === 0) {
          console.error('❌ CRITICAL: No audio data recorded - blob size is 0');
          resolve({ 
            success: false, 
            message: 'No audio data recorded. Please check microphone permissions and try again.' 
          });
          return;
        }

        if (audioBlob.size < 1000) {
          console.warn('⚠️ WARNING: Audio blob is very small:', audioBlob.size, 'bytes');
        }

        // SUCCESS - Return the blob
        console.log('✅ Audio blob ready for transcription');
        resolve({
          success: true,
          blob: audioBlob,
          message: 'Recording stopped successfully',
        });
      };

      // Add error handler
      this.mediaRecorder.onerror = (event) => {
        clearTimeout(stopTimeout);
        console.error('❌ MediaRecorder error:', event.error);
        this.isRecording = false;
        
        if (this.mediaStream) {
          this.mediaStream.getTracks().forEach((track) => track.stop());
        }
        
        resolve({ 
          success: false, 
          message: `Recording error: ${event.error}` 
        });
      };

      console.log('Stopping MediaRecorder...');
      this.mediaRecorder.stop();
    });
  }

  /**
   * Get audio stream for real-time processing
   */
  getAudioChunks() {
    return this.audioChunks;
  }

  /**
   * Check if currently recording
   */
  getRecordingState() {
    return this.isRecording;
  }

  /**
   * Cancel recording without saving
   */
  cancelRecording() {
    if (this.mediaRecorder) {
      this.mediaRecorder.stop();
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
    }
    this.audioChunks = [];
    this.isRecording = false;
  }
}

export default AudioCaptureService;
