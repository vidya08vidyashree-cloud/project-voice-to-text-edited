/**
 * System Compatibility Checker
 * Detects browser capabilities and system compatibility for voice recording
 * Works on: Windows, macOS, Linux (desktop browsers)
 */

export class SystemCompatibilityChecker {
  constructor() {
    this.capabilities = {
      hasUserMedia: false,
      hasWebAudio: false,
      hasMediaRecorder: false,
      hasBlob: false,
      hasFetch: false,
      browserName: 'Unknown',
      browserVersion: 'Unknown',
      osName: 'Unknown',
      isSecureContext: false,
      errors: [],
      warnings: [],
    };
  }

  /**
   * Comprehensive system compatibility check
   * Returns detailed report of what's supported
   */
  check() {
    console.log('🔍 SYSTEM COMPATIBILITY CHECK STARTED');
    console.log('═══════════════════════════════════════');

    // Check browser security context
    this.capabilities.isSecureContext = window.isSecureContext;
    if (!window.isSecureContext) {
      this.capabilities.warnings.push(
        '⚠️ NOT in secure context (HTTPS). Microphone may not work. For development, localhost is allowed.'
      );
    }

    // Check Navigator API
    this._checkNavigatorAPI();

    // Check Web Audio Context
    this._checkWebAudioContext();

    // Check MediaRecorder
    this._checkMediaRecorder();

    // Check Blob support
    this._checkBlobSupport();

    // Check Fetch API
    this._checkFetchAPI();

    // Detect browser and OS
    this._detectBrowserAndOS();

    // Log results
    this._logResults();

    // Check if all critical features are supported
    const isSupported = 
      this.capabilities.hasUserMedia &&
      this.capabilities.hasMediaRecorder &&
      this.capabilities.hasFetch;

    return {
      ...this.capabilities,
      isSupported,
      summary: this._generateSummary(),
    };
  }

  /**
   * Check Navigator.mediaDevices.getUserMedia support
   */
  _checkNavigatorAPI() {
    if (!navigator) {
      this.capabilities.errors.push('❌ Navigator object not available');
      return;
    }

    if (!navigator.mediaDevices) {
      this.capabilities.errors.push('❌ navigator.mediaDevices not available');
      return;
    }

    if (!navigator.mediaDevices.getUserMedia) {
      this.capabilities.errors.push('❌ getUserMedia not available');
      return;
    }

    this.capabilities.hasUserMedia = true;
    console.log('✅ getUserMedia API: SUPPORTED');
  }

  /**
   * Check Web Audio Context support
   */
  _checkWebAudioContext() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    
    if (!AudioContext) {
      this.capabilities.warnings.push(
        '⚠️ Web Audio Context not available (audio visualization may not work)'
      );
      return;
    }

    this.capabilities.hasWebAudio = true;
    console.log('✅ Web Audio Context: SUPPORTED');
  }

  /**
   * Check MediaRecorder support
   */
  _checkMediaRecorder() {
    if (!window.MediaRecorder) {
      this.capabilities.errors.push('❌ MediaRecorder not available');
      return;
    }

    this.capabilities.hasMediaRecorder = true;
    console.log('✅ MediaRecorder: SUPPORTED');

    // Check supported MIME types
    const mimeTypes = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4;codecs=mp4a.40.2',
      'audio/mpeg',
      'audio/wav',
    ];

    console.log('📋 Supported MIME types:');
    let supportedCount = 0;
    mimeTypes.forEach((type) => {
      const supported = MediaRecorder.isTypeSupported(type);
      console.log(`  ${supported ? '✅' : '❌'} ${type}`);
      if (supported) supportedCount++;
    });

    if (supportedCount === 0) {
      this.capabilities.warnings.push(
        '⚠️ No audio MIME types supported! Audio recording may not work.'
      );
    }
  }

  /**
   * Check Blob support
   */
  _checkBlobSupport() {
    if (!window.Blob) {
      this.capabilities.errors.push('❌ Blob not available');
      return;
    }

    this.capabilities.hasBlob = true;
    console.log('✅ Blob API: SUPPORTED');
  }

  /**
   * Check Fetch API support
   */
  _checkFetchAPI() {
    if (!window.fetch) {
      this.capabilities.errors.push('❌ Fetch API not available');
      return;
    }

    this.capabilities.hasFetch = true;
    console.log('✅ Fetch API: SUPPORTED');
  }

  /**
   * Detect browser name and version
   */
  _detectBrowserAndOS() {
    const ua = navigator.userAgent;

    // Detect browser
    let browserName = 'Unknown';
    let browserVersion = 'Unknown';

    if (ua.indexOf('Chrome') > -1 && ua.indexOf('Chromium') === -1) {
      browserName = 'Chrome';
      browserVersion = ua.split('Chrome/')[1]?.split(' ')[0] || 'Unknown';
    } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
      browserName = 'Safari';
      browserVersion = ua.split('Version/')[1]?.split(' ')[0] || 'Unknown';
    } else if (ua.indexOf('Firefox') > -1) {
      browserName = 'Firefox';
      browserVersion = ua.split('Firefox/')[1]?.split(' ')[0] || 'Unknown';
    } else if (ua.indexOf('Edg') > -1) {
      browserName = 'Edge';
      browserVersion = ua.split('Edg/')[1]?.split(' ')[0] || 'Unknown';
    } else if (ua.indexOf('Opera') > -1 || ua.indexOf('OPR') > -1) {
      browserName = 'Opera';
      browserVersion = ua.split('OPR/')[1]?.split(' ')[0] || 'Unknown';
    }

    this.capabilities.browserName = browserName;
    this.capabilities.browserVersion = browserVersion;

    // Detect OS
    let osName = 'Unknown';

    if (ua.indexOf('Win') > -1) {
      osName = 'Windows';
    } else if (ua.indexOf('Mac') > -1) {
      osName = 'macOS';
    } else if (ua.indexOf('X11') > -1 || ua.indexOf('Linux') > -1) {
      osName = 'Linux';
    } else if (ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) {
      osName = 'iOS (Not Supported)';
      this.capabilities.warnings.push(
        '⚠️ iOS detected. Voice recording may have limited support on iOS.'
      );
    } else if (ua.indexOf('Android') > -1) {
      osName = 'Android (Not Supported)';
      this.capabilities.warnings.push(
        '⚠️ Android detected. Voice recording may have limited support on Android.'
      );
    }

    this.capabilities.osName = osName;
    console.log(`🖥️ System: ${osName}`);
    console.log(`🌐 Browser: ${browserName} ${browserVersion}`);
  }

  /**
   * Log all compatibility results
   */
  _logResults() {
    console.log('═══════════════════════════════════════');
    console.log('CAPABILITY SUMMARY:');
    console.log(`  User Media: ${this.capabilities.hasUserMedia ? '✅' : '❌'}`);
    console.log(`  Web Audio: ${this.capabilities.hasWebAudio ? '✅' : '⚠️'}`);
    console.log(`  MediaRecorder: ${this.capabilities.hasMediaRecorder ? '✅' : '❌'}`);
    console.log(`  Blob API: ${this.capabilities.hasBlob ? '✅' : '❌'}`);
    console.log(`  Fetch API: ${this.capabilities.hasFetch ? '✅' : '❌'}`);
    console.log(`  Secure Context: ${this.capabilities.isSecureContext ? '✅' : '⚠️'}`);

    if (this.capabilities.errors.length > 0) {
      console.error('❌ CRITICAL ERRORS:');
      this.capabilities.errors.forEach((err) => console.error(`  ${err}`));
    }

    if (this.capabilities.warnings.length > 0) {
      console.warn('⚠️ WARNINGS:');
      this.capabilities.warnings.forEach((warn) => console.warn(`  ${warn}`));
    }

    console.log('═══════════════════════════════════════');
  }

  /**
   * Generate human-readable summary
   */
  _generateSummary() {
    const { isSupported, browserName, osName, errors, warnings } = this.capabilities;

    if (!isSupported) {
      return `❌ INCOMPATIBLE: ${browserName} on ${osName} does not support required features. Use Chrome, Firefox, or Edge on Windows/macOS/Linux.`;
    }

    if (warnings.length > 0) {
      return `⚠️ PARTIALLY SUPPORTED: ${browserName} on ${osName}. Some features may not work optimally. ${warnings[0]}`;
    }

    return `✅ FULLY SUPPORTED: ${browserName} ${this.capabilities.browserVersion} on ${osName} is fully compatible.`;
  }

  /**
   * Get browser-specific recommendations
   */
  getRecommendations() {
    const { browserName, osName, errors } = this.capabilities;

    const recommendations = [];

    if (errors.length > 0) {
      recommendations.push(
        'This browser does not support voice recording. Please use:'
      );
      recommendations.push('✅ Chrome 90+ (Windows/macOS/Linux)');
      recommendations.push('✅ Firefox 85+ (Windows/macOS/Linux)');
      recommendations.push('✅ Edge 90+ (Windows)');
      recommendations.push('✅ Safari 15+ (macOS)');
      return recommendations;
    }

    if (browserName === 'Safari') {
      recommendations.push('Safari detected. Tips for best results:');
      recommendations.push('• Allow microphone access when prompted');
      recommendations.push('• Check System Preferences → Security & Privacy → Microphone');
      recommendations.push('• Speak clearly at normal volume');
    }

    if (osName === 'Windows') {
      recommendations.push('Windows detected. Tips for best results:');
      recommendations.push('• Check Settings → Privacy & Security → Microphone');
      recommendations.push('• Allow microphone access for browser');
      recommendations.push('• Check Volume Mixer to ensure microphone input level is good');
    }

    if (osName === 'macOS') {
      recommendations.push('macOS detected. Tips for best results:');
      recommendations.push('• Check System Preferences → Security & Privacy → Microphone');
      recommendations.push('• Allow microphone access for browser');
      recommendations.push('• Restart browser if permissions don\'t work');
    }

    if (osName === 'Linux') {
      recommendations.push('Linux detected. Tips for best results:');
      recommendations.push('• Install PulseAudio: sudo apt-get install pulseaudio');
      recommendations.push('• Check microphone with: pactl list sources');
      recommendations.push('• Adjust microphone levels with: pavucontrol');
    }

    return recommendations;
  }
}

export default SystemCompatibilityChecker;
