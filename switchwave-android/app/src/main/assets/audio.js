class KeyboardAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.5;
  }

  // Initialize AudioContext on first user interaction
  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  // Generates white noise buffer
  getNoiseBuffer() {
    if (this.noiseBuffer) return this.noiseBuffer;
    this.init();
    if (!this.ctx) return null;
    
    const bufferSize = this.ctx.sampleRate * 0.1; // 100ms
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return this.noiseBuffer;
  }

  playSwitch(type, isSpace = false) {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const time = this.ctx.currentTime;
    // Add organic variation in pitch and volume to prevent robotic sound fatigue
    const pitchOffset = 0.95 + Math.random() * 0.1;
    const volumeMultiplier = 0.9 + Math.random() * 0.2;

    switch (type) {
      case 'blue':
        this.playBlue(time, pitchOffset, volumeMultiplier, isSpace);
        break;
      case 'brown':
        this.playBrown(time, pitchOffset, volumeMultiplier, isSpace);
        break;
      case 'red':
        this.playRed(time, pitchOffset, volumeMultiplier, isSpace);
        break;
    }
  }

  // --- Clicky Switch (Blue) ---
  // High-frequency mechanical snap (noise + oscillator click) + deep shell resonance
  playBlue(time, pitch, vol, isSpace) {
    // 1. Actuation click (noise burst)
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer();

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(5000 * pitch, time);
    noiseFilter.Q.setValueAtTime(3.0, time);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0, time);
    noiseGain.gain.linearRampToValueAtTime(0.35 * vol, time + 0.001);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.015);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    // 2. Metallic high click (sine pop)
    const oscClick = this.ctx.createOscillator();
    oscClick.type = 'triangle';
    oscClick.frequency.setValueAtTime(1400 * pitch, time);
    oscClick.frequency.exponentialRampToValueAtTime(800 * pitch, time + 0.008);

    const oscClickGain = this.ctx.createGain();
    oscClickGain.gain.setValueAtTime(0.0, time);
    oscClickGain.gain.linearRampToValueAtTime(0.25 * vol, time + 0.001);
    oscClickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.012);

    oscClick.connect(oscClickGain);
    oscClickGain.connect(this.masterGain);

    // 3. Housing bottoming-out thud
    const thud = this.ctx.createOscillator();
    thud.type = 'sine';
    
    // Spacebar has a much deeper resonance frequency
    const thudFreq = isSpace ? 80 : 130;
    const thudDuration = isSpace ? 0.08 : 0.04;
    
    thud.frequency.setValueAtTime(thudFreq * pitch, time);
    thud.frequency.exponentialRampToValueAtTime(40, time + thudDuration);

    const thudGain = this.ctx.createGain();
    thudGain.gain.setValueAtTime(0.0, time);
    thudGain.gain.linearRampToValueAtTime(isSpace ? 0.5 * vol : 0.25 * vol, time + 0.002);
    thudGain.gain.exponentialRampToValueAtTime(0.001, time + thudDuration);

    thud.connect(thudGain);
    thudGain.connect(this.masterGain);

    // Start & Stop nodes
    noise.start(time);
    noise.stop(time + 0.03);
    
    oscClick.start(time);
    oscClick.stop(time + 0.02);

    thud.start(time);
    thud.stop(time + thudDuration);
  }

  // --- Tactile Switch (Brown) ---
  // Muted bump (lower frequency noise pop) + moderate shell thud
  playBrown(time, pitch, vol, isSpace) {
    // 1. Soft bump click
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer();

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(2500 * pitch, time);
    noiseFilter.Q.setValueAtTime(2.0, time);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0, time);
    noiseGain.gain.linearRampToValueAtTime(0.18 * vol, time + 0.002);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.02);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    // 2. Base mechanical thud
    const thud = this.ctx.createOscillator();
    thud.type = 'sine';
    
    const thudFreq = isSpace ? 75 : 115;
    const thudDuration = isSpace ? 0.09 : 0.045;
    
    thud.frequency.setValueAtTime(thudFreq * pitch, time);
    thud.frequency.exponentialRampToValueAtTime(30, time + thudDuration);

    const thudGain = this.ctx.createGain();
    thudGain.gain.setValueAtTime(0.0, time);
    thudGain.gain.linearRampToValueAtTime(isSpace ? 0.45 * vol : 0.22 * vol, time + 0.002);
    thudGain.gain.exponentialRampToValueAtTime(0.001, time + thudDuration);

    thud.connect(thudGain);
    thudGain.connect(this.masterGain);

    noise.start(time);
    noise.stop(time + 0.04);

    thud.start(time);
    thud.stop(time + thudDuration);
  }

  // --- Linear Switch (Red) ---
  // Quietest. No click or tactile sound. Only a damp shell bottoming-out thud.
  playRed(time, pitch, vol, isSpace) {
    const thud = this.ctx.createOscillator();
    thud.type = 'sine';

    const thudFreq = isSpace ? 68 : 100;
    const thudDuration = isSpace ? 0.07 : 0.035;

    thud.frequency.setValueAtTime(thudFreq * pitch, time);
    thud.frequency.exponentialRampToValueAtTime(25, time + thudDuration);

    const thudGain = this.ctx.createGain();
    thudGain.gain.setValueAtTime(0.0, time);
    thudGain.gain.linearRampToValueAtTime(isSpace ? 0.4 * vol : 0.18 * vol, time + 0.002);
    thudGain.gain.exponentialRampToValueAtTime(0.001, time + thudDuration);

    // Filter high-frequencies out for linear switch (dampening)
    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(250, time);

    thud.connect(lowpass);
    lowpass.connect(thudGain);
    thudGain.connect(this.masterGain);

    thud.start(time);
    thud.stop(time + thudDuration);
  }
}

// Instantiate globally
window.switchAudio = new KeyboardAudio();
