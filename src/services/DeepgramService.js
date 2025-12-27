/**
 * Deepgram Transcription Service
 * Handles speech-to-text transcription using Deepgram API
 */

export class DeepgramService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.deepgram.com/v1';
  }

  /**
   * Transcribe audio blob to text using REST API
   * CRITICAL: Ensures accurate transcription with proper audio handling
   */
  async transcribeAudio(audioBlob) {
    // STEP 1: VALIDATE AUDIO BLOB
    if (!audioBlob) {
      return { success: false, message: 'No audio blob provided.' };
    }
    
    if (!(audioBlob instanceof Blob)) {
      console.error('❌ ERROR: audioBlob is not a Blob instance:', typeof audioBlob);
      return { success: false, message: 'Invalid audio data format.' };
    }
    
    if (audioBlob.size === 0) {
      return { success: false, message: '❌ Audio blob is empty. No audio was captured.' };
    }
    
    if (audioBlob.size < 1000) {
      console.warn('⚠️ WARNING: Audio blob is very small:', audioBlob.size, 'bytes (< 1KB)');
    }

    // STEP 2: DETERMINE CORRECT CONTENT TYPE
    let contentType = audioBlob.type;
    
    if (!contentType || contentType === '') {
      contentType = 'audio/webm;codecs=opus';
      console.warn('⚠️ Audio blob type not specified, using:', contentType);
    }
    
    // STEP 3: LOG AUDIO DETAILS FOR DEBUGGING
    console.log('═══════════════════════════════════════');
    console.log('🎵 AUDIO BLOB DETAILS:');
    console.log('  Size:', audioBlob.size, 'bytes');
    console.log('  Type:', contentType);
    console.log('  LastModified:', audioBlob.lastModified);
    console.log('═══════════════════════════════════════');
    
    // STEP 4: VALIDATE API KEY
    if (!this.apiKey || this.apiKey.trim() === '') {
      return { success: false, message: '❌ Deepgram API key is missing or empty.' };
    }
    
    if (this.apiKey.length < 20) {
      console.warn('⚠️ WARNING: API key seems too short:', this.apiKey.length, 'characters');
    }
    
    console.log('✅ API Key validation: OK (length:', this.apiKey.length, ')');
    
    // STEP 5: PREPARE REQUEST WITH STRICT PARAMETERS
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      controller.abort();
      console.error('❌ Request timeout after 30 seconds');
    }, 30000);
    
    try {
      // Build Deepgram API URL with all critical parameters
      const params = new URLSearchParams({
        model: 'nova-2',              // Latest & most accurate model
        smart_format: 'true',         // Enable smart formatting
        language: 'en',               // English
        punctuate: 'true',            // Add punctuation
        profanity_filter: 'false',    // Keep all words
        numerals: 'true',             // Format numbers
        spelling: 'true',             // Spelling correction
        filler_words: 'false',        // Remove filler words
      });
      
      const fetchUrl = `${this.baseUrl}/listen?${params.toString()}`;
      
      console.log('═══════════════════════════════════════');
      console.log('📡 DEEPGRAM API REQUEST:');
      console.log('  URL:', fetchUrl);
      console.log('  Method: POST');
      console.log('  Content-Type:', contentType);
      console.log('  Body Size:', audioBlob.size, 'bytes');
      console.log('═══════════════════════════════════════');
      
      // STEP 6: SEND REQUEST TO DEEPGRAM
      const response = await fetch(fetchUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Token ${this.apiKey}`,
          'Content-Type': contentType,
        },
        body: audioBlob,
        signal: controller.signal,
      });

      console.log('✅ Response received:');
      console.log('  Status:', response.status, response.statusText);
      console.log('  Headers:', {
        'content-type': response.headers.get('content-type'),
        'x-rate-limit-requests': response.headers.get('x-ratelimit-requests'),
        'x-rate-limit-remaining': response.headers.get('x-ratelimit-requests-remaining'),
      });

      // STEP 7: HANDLE ERRORS
      if (!response.ok) {
        let errorMessage = `API Error ${response.status}: ${response.statusText}`;
        
        try {
          const contentTypeHeader = response.headers.get('content-type');
          if (contentTypeHeader?.includes('application/json')) {
            const errorData = await response.json();
            console.error('❌ Deepgram API Error Response:', errorData);
            errorMessage = errorData.message || errorData.error || JSON.stringify(errorData);
          } else {
            const errorText = await response.text();
            console.error('❌ Deepgram API Error (text):', errorText);
            if (errorText) errorMessage = errorText;
          }
        } catch (parseErr) {
          console.error('Could not parse error response:', parseErr.message);
        }
        
        // SPECIFIC ERROR HANDLING
        if (response.status === 401) {
          return { 
            success: false, 
            message: '❌ Invalid Deepgram API key. Check your key at console.deepgram.com' 
          };
        }
        if (response.status === 400) {
          return { 
            success: false, 
            message: '❌ Invalid audio format or request. Try recording again with clearer speech.' 
          };
        }
        if (response.status === 429) {
          return { 
            success: false, 
            message: '❌ Rate limit exceeded. Please wait a moment and try again.' 
          };
        }
        
        throw new Error(errorMessage);
      }

      // STEP 8: PARSE RESPONSE
      const data = await response.json();
      
      console.log('═══════════════════════════════════════');
      console.log('📊 DEEPGRAM RESPONSE:');
      console.log('  Status: Success');
      console.log('  Raw Response Keys:', Object.keys(data));
      console.log('═══════════════════════════════════════');
      
      // STEP 9: EXTRACT TRANSCRIPT
      if (!data.results) {
        console.error('❌ No results in response:', data);
        return { 
          success: false, 
          message: 'No transcription results. Audio may not contain speech.' 
        };
      }
      
      if (!data.results.channels || data.results.channels.length === 0) {
        console.error('❌ No channels in results:', data.results);
        return { 
          success: false, 
          message: 'No audio channels found. Audio may be corrupted.' 
        };
      }
      
      const channel = data.results.channels[0];
      
      if (!channel.alternatives || channel.alternatives.length === 0) {
        console.error('❌ No alternatives in channel:', channel);
        return { 
          success: false, 
          message: 'No transcription alternatives found. Please try again.' 
        };
      }
      
      const alternative = channel.alternatives[0];
      const transcript = alternative.transcript?.trim();
      const confidence = alternative.confidence || 0;
      
      // STEP 10: VALIDATE TRANSCRIPT
      if (!transcript || transcript === '') {
        console.warn('⚠️ WARNING: Empty transcript received from Deepgram');
        return {
          success: true,
          transcript: '(No speech detected)',
          confidence: 0,
          message: 'No speech detected in audio',
        };
      }
      
      // STEP 11: LOG SUCCESS WITH DETAILS
      console.log('═══════════════════════════════════════');
      console.log('✅ TRANSCRIPTION SUCCESS!');
      console.log('  Transcript:', transcript);
      console.log('  Confidence:', (confidence * 100).toFixed(2) + '%');
      console.log('  Length:', transcript.length, 'characters');
      console.log('  Duration:', data.results.duration_seconds?.toFixed(2), 'seconds');
      console.log('  Model:', data.metadata?.model_info?.name || 'nova-2');
      console.log('═══════════════════════════════════════');
      
      return {
        success: true,
        transcript: transcript,
        confidence: Math.round(confidence * 100),
        message: 'Transcription successful',
        metadata: {
          duration: data.results.duration_seconds,
          model: data.metadata?.model_info?.name,
        },
      };
    } catch (error) {
      // STEP 12: COMPREHENSIVE ERROR HANDLING
      clearTimeout(timeout);
      
      console.error('═══════════════════════════════════════');
      console.error('❌ TRANSCRIPTION ERROR:');
      console.error('  Error Name:', error.name);
      console.error('  Error Message:', error.message);
      console.error('  Full Error:', error);
      console.error('═══════════════════════════════════════');
      
      if (error.name === 'AbortError') {
        return {
          success: false,
          message: '❌ Transcription request timed out. Please try again.',
        };
      }
      
      if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
        return {
          success: false,
          message: '❌ Network error. Check internet connection and try again.',
        };
      }
      
      return {
        success: false,
        message: `❌ Transcription error: ${error.message}`,
      };
    }
  }

  /**
   * Initialize WebSocket connection for real-time streaming transcription
   */
  async startRealtimeTranscription(onTranscript, onError) {
    try {
      const token = await this.getAccessToken();
      const ws = new WebSocket(
        `wss://api.deepgram.com/v1/listen?token=${token}&model=nova-2&interim_results=true&smart_format=true`
      );

      ws.onopen = () => {
        // WebSocket connected, ready for audio data
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (
          data.result &&
          data.result.results &&
          data.result.results[0] &&
          data.result.results[0].alternatives &&
          data.result.results[0].alternatives[0]
        ) {
          const transcript = data.result.results[0].alternatives[0].transcript;
          const isFinal = !data.result.is_final;

          onTranscript({
            transcript,
            isFinal,
            confidence: data.result.results[0].alternatives[0].confidence,
          });
        }
      };

      ws.onerror = (error) => {
        onError(`WebSocket error: ${error.message}`);
      };

      ws.onclose = () => {
        // Connection closed
      };

      return ws;
    } catch (error) {
      onError(`Realtime transcription error: ${error.message}`);
      return null;
    }
  }

  /**
   * Get temporary access token for WebSocket connection
   */
  async getAccessToken() {
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        apiKey: this.apiKey,
      }),
    });

    const data = await response.json();
    return data.token;
  }
}

export default DeepgramService;
