document.addEventListener('DOMContentLoaded', () => {
  // Ensure the audio synth object is loaded
  const switchAudio = window.switchAudio;
  const keyboardLayouts = window.keyboardLayouts;

  // ==========================================================================
  // STATE DEFINITION
  // ==========================================================================
  let state = {
    currentLayout: 'qwerty',
    currentSwitch: 'blue',
    currentTheme: 'cyberpunk',
    currentKeycapProfile: 'profile-rounded',
    volume: 50,
    rgbBrightness: 80,
    backlightMode: 'reactive',
    
    // Key states
    shiftActive: false,
    capsLockActive: false,
    
    // Typing Engine Stats
    isTestRunning: false,
    startTime: null,
    keystrokes: 0,
    incorrectKeyCount: 0,
    wpm: 0,
    cpm: 0,
    accuracy: 100,
    timerInterval: null,
    timeRemaining: 30,
    timeDuration: 30, // standard test duration
    practiceMode: 'custom', // custom (freeplay) or game prompts
    targetText: '',
  };

  // Select Prompt Options
  const prompts = {
    alphabet: "abcdefghijklmnopqrstuvwxyz",
    javascript: "const calculateWpm = (chars, time) => {\n  const words = chars / 5;\n  const minutes = time / 60;\n  return Math.round(words / minutes);\n};",
    "html-css": "<div class=\"flex-container\">\n  <header class=\"app-header\">\n    <h1 id=\"title\">SWITCHWAVE KB-800</h1>\n  </header>\n</div>",
    quotes: "Talk is cheap. Show me the code. - Linus Torvalds\nFirst, solve the problem. Then, write the code. - John Johnson\nSimplicity is the soul of efficiency. - Austin Freeman\nMake it work, make it right, make it fast. - Kent Beck"
  };

  // DOM Elements
  const layoutSelect = document.getElementById('layout-select');
  const switchSelect = document.getElementById('switch-select');
  const themeSelect = document.getElementById('theme-select');
  const keycapSelect = document.getElementById('keycap-select');
  const volumeSlider = document.getElementById('volume-slider');
  const volumeVal = document.getElementById('volume-val');
  const rgbSlider = document.getElementById('rgb-slider');
  const rgbVal = document.getElementById('rgb-val');
  const lightingMode = document.getElementById('lighting-mode');
  const playgroundInput = document.getElementById('playground-input');
  const keyboardDeck = document.getElementById('keyboard-deck');
  
  // Playground control buttons
  const promptSelect = document.getElementById('prompt-select');
  const resetStatsBtn = document.getElementById('reset-stats-btn');
  const clearTextBtn = document.getElementById('clear-text-btn');
  const practiceContainer = document.getElementById('practice-container');
  const targetPrompt = document.getElementById('target-prompt');

  // Stats Displays
  const wpmNum = document.querySelector('#stat-wpm .stat-num');
  const cpmNum = document.querySelector('#stat-cpm .stat-num');
  const accuracyNum = document.querySelector('#stat-accuracy .stat-num');
  const keystrokesNum = document.querySelector('#stat-keypresses .stat-num');
  const timeNum = document.querySelector('#stat-time .stat-num');

  // ==========================================================================
  // INITIALIZATION
  // ==========================================================================
  function init() {
    renderKeyboard();
    applyTheme(state.currentTheme);
    applyKeycapProfile(state.currentKeycapProfile);
    applyBacklightMode(state.backlightMode);
    
    // Sync slider starting volumes to Audio module
    switchAudio.setVolume(state.volume / 100);
    updateBacklightBrightness(state.rgbBrightness);
    
    bindEvents();
    resetStats();
  }

  // ==========================================================================
  // RENDERING LOGIC
  // ==========================================================================
  function renderKeyboard() {
    keyboardDeck.innerHTML = '';
    const layoutRows = keyboardLayouts[state.currentLayout];
    
    if (!layoutRows) return;

    layoutRows.forEach((row, rowIdx) => {
      const rowElement = document.createElement('div');
      rowElement.classList.add('keyboard-row');
      
      row.forEach((key, keyIdx) => {
        const keyElement = document.createElement('div');
        keyElement.classList.add('keycap');
        
        // Data attributes for layout mapping
        keyElement.dataset.code = key.code;
        keyElement.dataset.row = rowIdx;
        keyElement.dataset.key = keyIdx;
        
        // CSS properties for key width
        if (key.width) {
          keyElement.style.setProperty('--key-width', key.width);
        } else {
          keyElement.style.setProperty('--key-width', '1');
        }

        // Classification classes
        if (key.type) {
          keyElement.classList.add(`key-${key.type}`);
        }

        // Label structure
        const labelMain = document.createElement('span');
        labelMain.classList.add('key-label-main');
        
        // Render starting shift value if applicable
        const isLetter = key.code.startsWith('Key');
        let initialLabel = key.label;
        if (state.shiftActive) {
          initialLabel = key.shiftLabel || (isLetter ? key.label.toUpperCase() : key.label);
        } else if (state.capsLockActive && isLetter) {
          initialLabel = key.label.toUpperCase();
        }
        
        labelMain.textContent = initialLabel;
        keyElement.appendChild(labelMain);

        // Sublabel for shift keys
        if (key.shiftLabel && key.type !== 'action') {
          const labelSub = document.createElement('span');
          labelSub.classList.add('key-label-sub');
          labelSub.textContent = key.shiftLabel;
          keyElement.appendChild(labelSub);
        }

        rowElement.appendChild(keyElement);
      });

      keyboardDeck.appendChild(rowElement);
    });

    // Make sure we keep shift lock visual states after rendering
    syncLockVisualStates();
  }

  // Dynamically update keycap lettering when Shift/Caps state changes
  function updateKeyLabels() {
    const keycapElements = document.querySelectorAll('.keycap');
    keycapElements.forEach(keyEl => {
      const rowIdx = keyEl.dataset.row;
      const keyIdx = keyEl.dataset.key;
      const keyObj = keyboardLayouts[state.currentLayout][rowIdx][keyIdx];
      
      if (!keyObj) return;

      const isLetter = keyObj.code.startsWith('Key');
      let displayLabel = keyObj.label;

      if (state.shiftActive) {
        displayLabel = keyObj.shiftLabel || (isLetter ? keyObj.label.toUpperCase() : keyObj.label);
      } else if (state.capsLockActive && isLetter) {
        displayLabel = keyObj.label.toUpperCase();
      }

      const labelEl = keyEl.querySelector('.key-label-main');
      if (labelEl) {
        labelEl.textContent = displayLabel;
      }
    });
  }

  function syncLockVisualStates() {
    // Caps Lock indicator
    const capsEl = document.querySelector(`.keycap[data-code="CapsLock"]`);
    if (capsEl) {
      if (state.capsLockActive) {
        capsEl.classList.add('key-locked');
      } else {
        capsEl.classList.remove('key-locked');
      }
    }

    // Shift indicator
    const shiftLeftEl = document.querySelector(`.keycap[data-code="ShiftLeft"]`);
    const shiftRightEl = document.querySelector(`.keycap[data-code="ShiftRight"]`);
    [shiftLeftEl, shiftRightEl].forEach(el => {
      if (el) {
        if (state.shiftActive) {
          el.classList.add('key-locked');
        } else {
          el.classList.remove('key-locked');
        }
      }
    });
  }

  // ==========================================================================
  // CONFIGURATION APP STATE MUTATORS
  // ==========================================================================
  function applyTheme(themeName) {
    document.body.className = '';
    document.body.classList.add(`theme-${themeName}`);
    state.currentTheme = themeName;
  }

  function applyKeycapProfile(profileName) {
    const chassis = document.getElementById('keyboard-deck');
    chassis.className = 'keyboard-chassis';
    chassis.classList.add(profileName);
    state.currentKeycapProfile = profileName;
  }

  function applyBacklightMode(modeName) {
    const wrapper = document.querySelector('.keyboard-chassis-wrapper');
    // Clear old modes
    wrapper.classList.remove('light-mode-steady', 'light-mode-pulse', 'light-mode-reactive', 'light-mode-off');
    wrapper.classList.add(`light-mode-${modeName}`);
    state.backlightMode = modeName;
  }

  function updateBacklightBrightness(val) {
    state.rgbBrightness = val;
    rgbVal.textContent = `${val}%`;
    const brightnessAlpha = val / 100;
    
    // Set variables globally on document element for backlight alpha settings
    document.documentElement.style.setProperty('--key-backlight-active', `rgba(0, 240, 255, ${brightnessAlpha})`);
    
    // Set custom opacity scale to the ambient indicator
    const ambientGlow = document.querySelector('.keyboard-chassis');
    if (state.backlightMode !== 'off') {
      document.documentElement.style.setProperty('--backlight-ambient-opacity', brightnessAlpha * 0.15);
    }
  }

  // ==========================================================================
  // TYPING SPEED GAME ENGINE
  // ==========================================================================
  function setPracticeMode(mode) {
    state.practiceMode = mode;
    resetStats();

    if (mode === 'custom') {
      practiceContainer.style.display = 'none';
      playgroundInput.placeholder = "Type here using your virtual or physical keyboard to test the sound and speed...";
    } else {
      practiceContainer.style.display = 'block';
      playgroundInput.placeholder = "Start typing the text above to begin the challenge...";
      state.targetText = prompts[mode];
      renderTargetText();
    }
    playgroundInput.value = '';
    playgroundInput.focus();
  }

  function renderTargetText() {
    targetPrompt.innerHTML = '';
    const chars = state.targetText.split('');
    chars.forEach((char, idx) => {
      const span = document.createElement('span');
      // Treat special formatting tabs and newlines nicely
      if (char === '\n') {
        span.innerHTML = '↵<br>';
      } else if (char === ' ') {
        span.innerHTML = '&nbsp;'; // visual spacing helper
      } else {
        span.textContent = char;
      }
      span.dataset.index = idx;
      if (idx === 0) {
        span.classList.add('char-current');
      }
      targetPrompt.appendChild(span);
    });
  }

  function startSpeedTest() {
    state.isTestRunning = true;
    state.startTime = new Date();
    state.keystrokes = 0;
    state.incorrectKeyCount = 0;

    // Start timer interval
    state.timeRemaining = state.timeDuration;
    timeNum.textContent = `${state.timeRemaining}s`;

    state.timerInterval = setInterval(() => {
      state.timeRemaining--;
      timeNum.textContent = `${state.timeRemaining}s`;

      calculateRealtimeStats();

      if (state.timeRemaining <= 0) {
        finishSpeedTest();
      }
    }, 1000);
  }

  function handlePracticeTyping(inputValue) {
    if (!state.isTestRunning && inputValue.length > 0) {
      startSpeedTest();
    }

    const inputChars = inputValue.split('');
    const targetChars = state.targetText.split('');
    
    // Loop through character elements in container and update status classes
    const spanElements = targetPrompt.querySelectorAll('span');
    let errorsCount = 0;

    spanElements.forEach((span, idx) => {
      const targetChar = targetChars[idx];
      const inputChar = inputChars[idx];

      // Reset style classes
      span.className = '';

      if (idx === inputChars.length) {
        span.classList.add('char-current');
      }

      if (inputChar === undefined) {
        // Not typed yet
        return;
      }

      if (inputChar === targetChar || (targetChar === '\n' && inputChar === '\n')) {
        span.classList.add('char-correct');
      } else {
        span.classList.add('char-incorrect');
        errorsCount++;
      }
    });

    // Keystrokes counting (we map input value length, but accumulate mistakes)
    state.keystrokes = inputValue.length;
    state.incorrectKeyCount = errorsCount;
    keystrokesNum.textContent = state.keystrokes;

    calculateRealtimeStats();

    // Check completion condition
    if (inputValue.length >= targetChars.length) {
      finishSpeedTest();
    }
  }

  // Free play telemetry tracking
  function handleFreeplayTyping() {
    if (!state.isTestRunning && playgroundInput.value.length > 0) {
      state.isTestRunning = true;
      state.startTime = new Date();
      state.keystrokes = 0;
      
      state.timerInterval = setInterval(() => {
        calculateRealtimeStats();
      }, 1000);
    }
    
    state.keystrokes++;
    keystrokesNum.textContent = state.keystrokes;
    calculateRealtimeStats();
  }

  function calculateRealtimeStats() {
    if (!state.startTime) return;

    const currentTime = new Date();
    const elapsedMinutes = (currentTime - state.startTime) / 60000;
    
    if (elapsedMinutes <= 0) return;

    if (state.practiceMode === 'custom') {
      // In freeplay, assume 5 chars = 1 word
      state.cpm = Math.round(state.keystrokes / elapsedMinutes);
      state.wpm = Math.round((state.keystrokes / 5) / elapsedMinutes);
      state.accuracy = 100; // Hard to calculate accuracy in arbitrary typing without matching target
    } else {
      // Practice mode accurate stats
      const correctCount = Math.max(0, state.keystrokes - state.incorrectKeyCount);
      state.cpm = Math.round(state.keystrokes / elapsedMinutes);
      state.wpm = Math.round((correctCount / 5) / elapsedMinutes);
      state.accuracy = state.keystrokes > 0 ? Math.round((correctCount / state.keystrokes) * 100) : 100;
    }

    wpmNum.textContent = String(state.wpm).padStart(2, '0');
    cpmNum.textContent = String(state.cpm).padStart(3, '0');
    accuracyNum.textContent = `${state.accuracy}%`;
  }

  function finishSpeedTest() {
    clearInterval(state.timerInterval);
    state.isTestRunning = false;
    
    // Display final stats
    calculateRealtimeStats();
    
    // Quick highlight effect on stats
    const statsCards = document.querySelectorAll('.stat-card');
    statsCards.forEach(card => {
      card.style.transform = 'scale(1.05)';
      card.style.borderColor = 'var(--accent-secondary)';
      setTimeout(() => {
        card.style.transform = 'none';
        card.style.borderColor = 'var(--card-border)';
      }, 500);
    });

    playgroundInput.blur();
  }

  function resetStats() {
    clearInterval(state.timerInterval);
    state.isTestRunning = false;
    state.startTime = null;
    state.keystrokes = 0;
    state.incorrectKeyCount = 0;
    state.wpm = 0;
    state.cpm = 0;
    state.accuracy = 100;
    state.timeRemaining = state.timeDuration;

    wpmNum.textContent = '00';
    cpmNum.textContent = '000';
    accuracyNum.textContent = '100%';
    keystrokesNum.textContent = '0';
    timeNum.textContent = `${state.timeDuration}s`;

    if (state.practiceMode !== 'custom') {
      renderTargetText();
    }
  }

  // ==========================================================================
  // HARDWARE EVENT HANDLERS
  // ==========================================================================
  function bindEvents() {
    // Layout Swapping
    layoutSelect.addEventListener('change', (e) => {
      state.currentLayout = e.target.value;
      renderKeyboard();
      resetStats();
    });

    // Sound Selection
    switchSelect.addEventListener('change', (e) => {
      state.currentSwitch = e.target.value;
    });

    // Theme Selection
    themeSelect.addEventListener('change', (e) => {
      applyTheme(e.target.value);
    });

    // Keycap Profile Selection
    keycapSelect.addEventListener('change', (e) => {
      applyKeycapProfile(e.target.value);
    });

    // Volume Adjustment
    volumeSlider.addEventListener('input', (e) => {
      state.volume = parseInt(e.target.value);
      volumeVal.textContent = `${state.volume}%`;
      switchAudio.setVolume(state.volume / 100);
    });

    // RGB Slider
    rgbSlider.addEventListener('input', (e) => {
      updateBacklightBrightness(parseInt(e.target.value));
    });

    // Lighting Mode
    lightingMode.addEventListener('change', (e) => {
      applyBacklightMode(e.target.value);
    });

    // Typing Mode Trigger
    promptSelect.addEventListener('change', (e) => {
      setPracticeMode(e.target.value);
    });

    // Reset Trigger
    resetStatsBtn.addEventListener('click', () => {
      playgroundInput.value = '';
      resetStats();
      playgroundInput.focus();
    });

    // Clear Text trigger
    clearTextBtn.addEventListener('click', () => {
      playgroundInput.value = '';
      resetStats();
      playgroundInput.focus();
    });

    // Text Input Events
    playgroundInput.addEventListener('input', (e) => {
      if (state.practiceMode === 'custom') {
        handleFreeplayTyping();
      } else {
        handlePracticeTyping(e.target.value);
      }
    });

    // --- Physical Keypress Handlers ---
    window.addEventListener('keydown', (e) => {
      // Find virtual key element corresponding to event code
      const keyEl = document.querySelector(`.keycap[data-code="${e.code}"]`);
      if (keyEl) {
        keyEl.classList.add('key-pressed');
        
        // Play click sound
        const isSpace = e.code === 'Space';
        switchAudio.playSwitch(state.currentSwitch, isSpace);

        // Keep shift locked while holding
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
          state.shiftActive = true;
          updateKeyLabels();
          syncLockVisualStates();
        }

        // Toggle caps lock indicator
        if (e.code === 'CapsLock') {
          state.capsLockActive = e.getModifierState('CapsLock');
          updateKeyLabels();
          syncLockVisualStates();
        }
      }

      // If document is focused somewhere else, force typing input focus on playground
      if (document.activeElement !== playgroundInput && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
        playgroundInput.focus();
      }
    });

    window.addEventListener('keyup', (e) => {
      const keyEl = document.querySelector(`.keycap[data-code="${e.code}"]`);
      if (keyEl) {
        keyEl.classList.remove('key-pressed');

        // Turn off shift state
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
          state.shiftActive = false;
          updateKeyLabels();
          syncLockVisualStates();
        }
        
        // Sync caps lock just in case
        if (e.code === 'CapsLock') {
          state.capsLockActive = e.getModifierState('CapsLock');
          updateKeyLabels();
          syncLockVisualStates();
        }
      }
    });

    // Sync Capslock state on window focus
    window.addEventListener('focus', (e) => {
      try {
        const checkCaps = e.getModifierState ? e.getModifierState('CapsLock') : false;
        if (checkCaps !== state.capsLockActive) {
          state.capsLockActive = checkCaps;
          updateKeyLabels();
          syncLockVisualStates();
        }
      } catch (err) {}
    });

    // --- On-Screen Virtual Click Handlers ---
    keyboardDeck.addEventListener('mousedown', (e) => {
      const keycap = e.target.closest('.keycap');
      if (!keycap) return;

      const code = keycap.dataset.code;
      const rowIdx = parseInt(keycap.dataset.row);
      const keyIdx = parseInt(keycap.dataset.key);
      const keyObj = keyboardLayouts[state.currentLayout][rowIdx][keyIdx];

      if (!keyObj) return;

      keycap.classList.add('key-pressed');
      
      // Play switch sound
      const isSpace = code === 'Space';
      switchAudio.playSwitch(state.currentSwitch, isSpace);

      // Handle insertion logic
      handleVirtualKeyInput(keyObj);
    });

    window.addEventListener('mouseup', () => {
      // De-press any active virtual keycap
      const activeKeys = document.querySelectorAll('.keycap.key-pressed');
      activeKeys.forEach(key => key.classList.remove('key-pressed'));
    });
  }

  function handleVirtualKeyInput(keyObj) {
    const start = playgroundInput.selectionStart;
    const end = playgroundInput.selectionEnd;
    let currentValue = playgroundInput.value;

    const isLetter = keyObj.code.startsWith('Key');

    // Handle shift-modifier labels
    let charToInsert = keyObj.label;
    if (state.shiftActive) {
      charToInsert = keyObj.shiftLabel || (isLetter ? keyObj.label.toUpperCase() : keyObj.label);
    } else if (state.capsLockActive && isLetter) {
      charToInsert = keyObj.label.toUpperCase();
    }

    if (keyObj.type === 'action') {
      if (keyObj.code === 'Backspace') {
        if (start > 0 || start !== end) {
          const deleteCount = start === end ? 1 : 0;
          const leftCut = start === end ? start - 1 : start;
          playgroundInput.value = currentValue.slice(0, leftCut) + currentValue.slice(end);
          playgroundInput.setSelectionRange(leftCut, leftCut);
        }
      } else if (keyObj.code === 'Space') {
        playgroundInput.value = currentValue.slice(0, start) + ' ' + currentValue.slice(end);
        playgroundInput.setSelectionRange(start + 1, start + 1);
      } else if (keyObj.code === 'Tab') {
        // Insert double-space for programmatic feel
        playgroundInput.value = currentValue.slice(0, start) + '  ' + currentValue.slice(end);
        playgroundInput.setSelectionRange(start + 2, start + 2);
      } else if (keyObj.code === 'Enter' || keyObj.code === 'EmojiEnter' || keyObj.code === 'NumpadEnter') {
        playgroundInput.value = currentValue.slice(0, start) + '\n' + currentValue.slice(end);
        playgroundInput.setSelectionRange(start + 1, start + 1);
      } else if (keyObj.code === 'ShiftLeft' || keyObj.code === 'ShiftRight') {
        state.shiftActive = !state.shiftActive;
        updateKeyLabels();
        syncLockVisualStates();
      } else if (keyObj.code === 'CapsLock') {
        state.capsLockActive = !state.capsLockActive;
        updateKeyLabels();
        syncLockVisualStates();
      }
    } else if (keyObj.type === 'space') {
      playgroundInput.value = currentValue.slice(0, start) + ' ' + currentValue.slice(end);
      playgroundInput.setSelectionRange(start + 1, start + 1);
    } else {
      // Normal standard typing character
      playgroundInput.value = currentValue.slice(0, start) + charToInsert + currentValue.slice(end);
      playgroundInput.setSelectionRange(start + charToInsert.length, start + charToInsert.length);

      // Disable shift state after typing single character if shifted visually (normal mobile layout)
      if (state.shiftActive) {
        state.shiftActive = false;
        updateKeyLabels();
        syncLockVisualStates();
      }
    }

    // Fire typing handlers
    playgroundInput.focus();
    if (state.practiceMode === 'custom') {
      handleFreeplayTyping();
    } else {
      handlePracticeTyping(playgroundInput.value);
    }
  }

  // Run the keyboard initializer
  init();
});
