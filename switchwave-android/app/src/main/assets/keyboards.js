const keyboardLayouts = {
  qwerty: [
    // Row 1
    [
      { code: 'Backquote', label: '`', shiftLabel: '~' },
      { code: 'Digit1', label: '1', shiftLabel: '!' },
      { code: 'Digit2', label: '2', shiftLabel: '@' },
      { code: 'Digit3', label: '3', shiftLabel: '#' },
      { code: 'Digit4', label: '4', shiftLabel: '$' },
      { code: 'Digit5', label: '5', shiftLabel: '%' },
      { code: 'Digit6', label: '6', shiftLabel: '^' },
      { code: 'Digit7', label: '7', shiftLabel: '&' },
      { code: 'Digit8', label: '8', shiftLabel: '*' },
      { code: 'Digit9', label: '9', shiftLabel: '(' },
      { code: 'Digit0', label: '0', shiftLabel: ')' },
      { code: 'Minus', label: '-', shiftLabel: '_' },
      { code: 'Equal', label: '=', shiftLabel: '+' },
      { code: 'Backspace', label: 'Backspace', width: 2.0, type: 'action' }
    ],
    // Row 2
    [
      { code: 'Tab', label: 'Tab', width: 1.5, type: 'action' },
      { code: 'KeyQ', label: 'q', shiftLabel: 'Q' },
      { code: 'KeyW', label: 'w', shiftLabel: 'W' },
      { code: 'KeyE', label: 'e', shiftLabel: 'E' },
      { code: 'KeyR', label: 'r', shiftLabel: 'R' },
      { code: 'KeyT', label: 't', shiftLabel: 'T' },
      { code: 'KeyY', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyU', label: 'u', shiftLabel: 'U' },
      { code: 'KeyI', label: 'i', shiftLabel: 'I' },
      { code: 'KeyO', label: 'o', shiftLabel: 'O' },
      { code: 'KeyP', label: 'p', shiftLabel: 'P' },
      { code: 'BracketLeft', label: '[', shiftLabel: '{' },
      { code: 'BracketRight', label: ']', shiftLabel: '}' },
      { code: 'Backslash', label: '\\', shiftLabel: '|', width: 1.5 }
    ],
    // Row 3
    [
      { code: 'CapsLock', label: 'Caps Lock', width: 1.85, type: 'action' },
      { code: 'KeyA', label: 'a', shiftLabel: 'A' },
      { code: 'KeyS', label: 's', shiftLabel: 'S' },
      { code: 'KeyD', label: 'd', shiftLabel: 'D' },
      { code: 'KeyF', label: 'f', shiftLabel: 'F' },
      { code: 'KeyG', label: 'g', shiftLabel: 'G' },
      { code: 'KeyH', label: 'h', shiftLabel: 'H' },
      { code: 'KeyJ', label: 'j', shiftLabel: 'J' },
      { code: 'KeyK', label: 'k', shiftLabel: 'K' },
      { code: 'KeyL', label: 'l', shiftLabel: 'L' },
      { code: 'Semicolon', label: ';', shiftLabel: ':' },
      { code: 'Quote', label: "'", shiftLabel: '"' },
      { code: 'Enter', label: 'Enter', width: 2.15, type: 'action' }
    ],
    // Row 4
    [
      { code: 'ShiftLeft', label: 'Shift', width: 2.35, type: 'action' },
      { code: 'KeyZ', label: 'z', shiftLabel: 'Z' },
      { code: 'KeyX', label: 'x', shiftLabel: 'X' },
      { code: 'KeyC', label: 'c', shiftLabel: 'C' },
      { code: 'KeyV', label: 'v', shiftLabel: 'V' },
      { code: 'KeyB', label: 'b', shiftLabel: 'B' },
      { code: 'KeyN', label: 'n', shiftLabel: 'N' },
      { code: 'KeyM', label: 'm', shiftLabel: 'M' },
      { code: 'Comma', label: ',', shiftLabel: '<' },
      { code: 'Period', label: '.', shiftLabel: '>' },
      { code: 'Slash', label: '/', shiftLabel: '?' },
      { code: 'ShiftRight', label: 'Shift', width: 2.65, type: 'action' }
    ],
    // Row 5
    [
      { code: 'ControlLeft', label: 'Ctrl', width: 1.5, type: 'action' },
      { code: 'MetaLeft', label: 'Win', width: 1.25, type: 'action' },
      { code: 'AltLeft', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'Space', label: ' ', width: 6.25, type: 'space' },
      { code: 'AltRight', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'MetaRight', label: 'Fn', width: 1.25, type: 'action' },
      { code: 'ControlRight', label: 'Ctrl', width: 1.5, type: 'action' }
    ]
  ],

  azerty: [
    // Row 1
    [
      { code: 'Backquote', label: '²', shiftLabel: '²' },
      { code: 'Digit1', label: '&', shiftLabel: '1' },
      { code: 'Digit2', label: 'é', shiftLabel: '2' },
      { code: 'Digit3', label: '"', shiftLabel: '3' },
      { code: 'Digit4', label: "'", shiftLabel: '4' },
      { code: 'Digit5', label: '(', shiftLabel: '5' },
      { code: 'Digit6', label: '-', shiftLabel: '6' },
      { code: 'Digit7', label: 'è', shiftLabel: '7' },
      { code: 'Digit8', label: '_', shiftLabel: '8' },
      { code: 'Digit9', label: 'ç', shiftLabel: '9' },
      { code: 'Digit0', label: 'à', shiftLabel: '0' },
      { code: 'Minus', label: ')', shiftLabel: '°' },
      { code: 'Equal', label: '=', shiftLabel: '+' },
      { code: 'Backspace', label: 'Backspace', width: 2.0, type: 'action' }
    ],
    // Row 2
    [
      { code: 'Tab', label: 'Tab', width: 1.5, type: 'action' },
      { code: 'KeyQ', label: 'a', shiftLabel: 'A' },
      { code: 'KeyW', label: 'z', shiftLabel: 'Z' },
      { code: 'KeyE', label: 'e', shiftLabel: 'E' },
      { code: 'KeyR', label: 'r', shiftLabel: 'R' },
      { code: 'KeyT', label: 't', shiftLabel: 'T' },
      { code: 'KeyY', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyU', label: 'u', shiftLabel: 'U' },
      { code: 'KeyI', label: 'i', shiftLabel: 'I' },
      { code: 'KeyO', label: 'o', shiftLabel: 'O' },
      { code: 'KeyP', label: 'p', shiftLabel: 'P' },
      { code: 'BracketLeft', label: '^', shiftLabel: '¨' },
      { code: 'BracketRight', label: '$', shiftLabel: '£' },
      { code: 'Backslash', label: '*', shiftLabel: 'µ', width: 1.5 }
    ],
    // Row 3
    [
      { code: 'CapsLock', label: 'Caps Lock', width: 1.85, type: 'action' },
      { code: 'KeyA', label: 'q', shiftLabel: 'Q' },
      { code: 'KeyS', label: 's', shiftLabel: 'S' },
      { code: 'KeyD', label: 'd', shiftLabel: 'D' },
      { code: 'KeyF', label: 'f', shiftLabel: 'F' },
      { code: 'KeyG', label: 'g', shiftLabel: 'G' },
      { code: 'KeyH', label: 'h', shiftLabel: 'H' },
      { code: 'KeyJ', label: 'j', shiftLabel: 'J' },
      { code: 'KeyK', label: 'k', shiftLabel: 'K' },
      { code: 'KeyL', label: 'l', shiftLabel: 'L' },
      { code: 'Semicolon', label: 'm', shiftLabel: 'M' },
      { code: 'Quote', label: '%', shiftLabel: 'ù' },
      { code: 'Enter', label: 'Enter', width: 2.15, type: 'action' }
    ],
    // Row 4
    [
      { code: 'ShiftLeft', label: 'Shift', width: 2.35, type: 'action' },
      { code: 'KeyZ', label: 'w', shiftLabel: 'W' },
      { code: 'KeyX', label: 'x', shiftLabel: 'X' },
      { code: 'KeyC', label: 'c', shiftLabel: 'C' },
      { code: 'KeyV', label: 'v', shiftLabel: 'V' },
      { code: 'KeyB', label: 'b', shiftLabel: 'B' },
      { code: 'KeyN', label: 'n', shiftLabel: 'N' },
      { code: 'KeyM', label: ',', shiftLabel: '?' },
      { code: 'Comma', label: ';', shiftLabel: '.' },
      { code: 'Period', label: ':', shiftLabel: '/' },
      { code: 'Slash', label: '!', shiftLabel: '§' },
      { code: 'ShiftRight', label: 'Shift', width: 2.65, type: 'action' }
    ],
    // Row 5
    [
      { code: 'ControlLeft', label: 'Ctrl', width: 1.5, type: 'action' },
      { code: 'MetaLeft', label: 'Win', width: 1.25, type: 'action' },
      { code: 'AltLeft', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'Space', label: ' ', width: 6.25, type: 'space' },
      { code: 'AltRight', label: 'AltGr', width: 1.25, type: 'action' },
      { code: 'MetaRight', label: 'Fn', width: 1.25, type: 'action' },
      { code: 'ControlRight', label: 'Ctrl', width: 1.5, type: 'action' }
    ]
  ],

  qwertz: [
    // Row 1
    [
      { code: 'Backquote', label: '^', shiftLabel: '°' },
      { code: 'Digit1', label: '1', shiftLabel: '!' },
      { code: 'Digit2', label: '2', shiftLabel: '"' },
      { code: 'Digit3', label: '3', shiftLabel: '§' },
      { code: 'Digit4', label: '4', shiftLabel: '$' },
      { code: 'Digit5', label: '5', shiftLabel: '%' },
      { code: 'Digit6', label: '6', shiftLabel: '&' },
      { code: 'Digit7', label: '7', shiftLabel: '/' },
      { code: 'Digit8', label: '8', shiftLabel: '(' },
      { code: 'Digit9', label: '9', shiftLabel: ')' },
      { code: 'Digit0', label: '0', shiftLabel: '=' },
      { code: 'Minus', label: 'ß', shiftLabel: '?' },
      { code: 'Equal', label: '´', shiftLabel: '`' },
      { code: 'Backspace', label: 'Backspace', width: 2.0, type: 'action' }
    ],
    // Row 2
    [
      { code: 'Tab', label: 'Tab', width: 1.5, type: 'action' },
      { code: 'KeyQ', label: 'q', shiftLabel: 'Q' },
      { code: 'KeyW', label: 'w', shiftLabel: 'W' },
      { code: 'KeyE', label: 'e', shiftLabel: 'E' },
      { code: 'KeyR', label: 'r', shiftLabel: 'R' },
      { code: 'KeyT', label: 'z', shiftLabel: 'Z' }, // Y/Z swapped
      { code: 'KeyY', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyU', label: 'u', shiftLabel: 'U' },
      { code: 'KeyI', label: 'i', shiftLabel: 'I' },
      { code: 'KeyO', label: 'o', shiftLabel: 'O' },
      { code: 'KeyP', label: 'p', shiftLabel: 'P' },
      { code: 'BracketLeft', label: 'ü', shiftLabel: 'Ü' },
      { code: 'BracketRight', label: '+', shiftLabel: '*' },
      { code: 'Backslash', label: '#', shiftLabel: "'", width: 1.5 }
    ],
    // Row 3
    [
      { code: 'CapsLock', label: 'Caps Lock', width: 1.85, type: 'action' },
      { code: 'KeyA', label: 'a', shiftLabel: 'A' },
      { code: 'KeyS', label: 's', shiftLabel: 'S' },
      { code: 'KeyD', label: 'd', shiftLabel: 'D' },
      { code: 'KeyF', label: 'f', shiftLabel: 'F' },
      { code: 'KeyG', label: 'g', shiftLabel: 'G' },
      { code: 'KeyH', label: 'h', shiftLabel: 'H' },
      { code: 'KeyJ', label: 'j', shiftLabel: 'J' },
      { code: 'KeyK', label: 'k', shiftLabel: 'K' },
      { code: 'KeyL', label: 'l', shiftLabel: 'L' },
      { code: 'Semicolon', label: 'ö', shiftLabel: 'Ö' },
      { code: 'Quote', label: 'ä', shiftLabel: 'Ä' },
      { code: 'Enter', label: 'Enter', width: 2.15, type: 'action' }
    ],
    // Row 4
    [
      { code: 'ShiftLeft', label: 'Shift', width: 2.35, type: 'action' },
      { code: 'KeyZ', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyX', label: 'x', shiftLabel: 'X' },
      { code: 'KeyC', label: 'c', shiftLabel: 'C' },
      { code: 'KeyV', label: 'v', shiftLabel: 'V' },
      { code: 'KeyB', label: 'b', shiftLabel: 'B' },
      { code: 'KeyN', label: 'n', shiftLabel: 'N' },
      { code: 'KeyM', label: 'm', shiftLabel: 'M' },
      { code: 'Comma', label: ',', shiftLabel: ';' },
      { code: 'Period', label: '.', shiftLabel: ':' },
      { code: 'Slash', label: '-', shiftLabel: '_' },
      { code: 'ShiftRight', label: 'Shift', width: 2.65, type: 'action' }
    ],
    // Row 5
    [
      { code: 'ControlLeft', label: 'Ctrl', width: 1.5, type: 'action' },
      { code: 'MetaLeft', label: 'Win', width: 1.25, type: 'action' },
      { code: 'AltLeft', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'Space', label: ' ', width: 6.25, type: 'space' },
      { code: 'AltRight', label: 'AltGr', width: 1.25, type: 'action' },
      { code: 'MetaRight', label: 'Fn', width: 1.25, type: 'action' },
      { code: 'ControlRight', label: 'Ctrl', width: 1.5, type: 'action' }
    ]
  ],

  colemak: [
    // Row 1
    [
      { code: 'Backquote', label: '`', shiftLabel: '~' },
      { code: 'Digit1', label: '1', shiftLabel: '!' },
      { code: 'Digit2', label: '2', shiftLabel: '@' },
      { code: 'Digit3', label: '3', shiftLabel: '#' },
      { code: 'Digit4', label: '4', shiftLabel: '$' },
      { code: 'Digit5', label: '5', shiftLabel: '%' },
      { code: 'Digit6', label: '6', shiftLabel: '^' },
      { code: 'Digit7', label: '7', shiftLabel: '&' },
      { code: 'Digit8', label: '8', shiftLabel: '*' },
      { code: 'Digit9', label: '9', shiftLabel: '(' },
      { code: 'Digit0', label: '0', shiftLabel: ')' },
      { code: 'Minus', label: '-', shiftLabel: '_' },
      { code: 'Equal', label: '=', shiftLabel: '+' },
      { code: 'Backspace', label: 'Backspace', width: 2.0, type: 'action' }
    ],
    // Row 2
    [
      { code: 'Tab', label: 'Tab', width: 1.5, type: 'action' },
      { code: 'KeyQ', label: 'q', shiftLabel: 'Q' },
      { code: 'KeyW', label: 'w', shiftLabel: 'W' },
      { code: 'KeyE', label: 'f', shiftLabel: 'F' },
      { code: 'KeyR', label: 'p', shiftLabel: 'P' },
      { code: 'KeyT', label: 'g', shiftLabel: 'G' },
      { code: 'KeyY', label: 'j', shiftLabel: 'J' },
      { code: 'KeyU', label: 'l', shiftLabel: 'L' },
      { code: 'KeyI', label: 'u', shiftLabel: 'U' },
      { code: 'KeyO', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyP', label: ';', shiftLabel: ':' },
      { code: 'BracketLeft', label: '[', shiftLabel: '{' },
      { code: 'BracketRight', label: ']', shiftLabel: '}' },
      { code: 'Backslash', label: '\\', shiftLabel: '|', width: 1.5 }
    ],
    // Row 3
    [
      { code: 'CapsLock', label: 'Backspace', width: 1.85, type: 'action' }, // Colemak replaces CapsLock with Backspace
      { code: 'KeyA', label: 'a', shiftLabel: 'A' },
      { code: 'KeyS', label: 'r', shiftLabel: 'R' },
      { code: 'KeyD', label: 's', shiftLabel: 'S' },
      { code: 'KeyF', label: 't', shiftLabel: 'T' },
      { code: 'KeyG', label: 'd', shiftLabel: 'D' },
      { code: 'KeyH', label: 'h', shiftLabel: 'H' },
      { code: 'KeyJ', label: 'n', shiftLabel: 'N' },
      { code: 'KeyK', label: 'e', shiftLabel: 'E' },
      { code: 'KeyL', label: 'i', shiftLabel: 'I' },
      { code: 'Semicolon', label: 'o', shiftLabel: 'O' },
      { code: 'Quote', label: "'", shiftLabel: '"' },
      { code: 'Enter', label: 'Enter', width: 2.15, type: 'action' }
    ],
    // Row 4
    [
      { code: 'ShiftLeft', label: 'Shift', width: 2.35, type: 'action' },
      { code: 'KeyZ', label: 'z', shiftLabel: 'Z' },
      { code: 'KeyX', label: 'x', shiftLabel: 'X' },
      { code: 'KeyC', label: 'c', shiftLabel: 'C' },
      { code: 'KeyV', label: 'v', shiftLabel: 'V' },
      { code: 'KeyB', label: 'b', shiftLabel: 'B' },
      { code: 'KeyN', label: 'k', shiftLabel: 'K' },
      { code: 'KeyM', label: 'm', shiftLabel: 'M' },
      { code: 'Comma', label: ',', shiftLabel: '<' },
      { code: 'Period', label: '.', shiftLabel: '>' },
      { code: 'Slash', label: '/', shiftLabel: '?' },
      { code: 'ShiftRight', label: 'Shift', width: 2.65, type: 'action' }
    ],
    // Row 5
    [
      { code: 'ControlLeft', label: 'Ctrl', width: 1.5, type: 'action' },
      { code: 'MetaLeft', label: 'Win', width: 1.25, type: 'action' },
      { code: 'AltLeft', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'Space', label: ' ', width: 6.25, type: 'space' },
      { code: 'AltRight', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'MetaRight', label: 'Fn', width: 1.25, type: 'action' },
      { code: 'ControlRight', label: 'Ctrl', width: 1.5, type: 'action' }
    ]
  ],

  dvorak: [
    // Row 1
    [
      { code: 'Backquote', label: '`', shiftLabel: '~' },
      { code: 'Digit1', label: '1', shiftLabel: '!' },
      { code: 'Digit2', label: '2', shiftLabel: '@' },
      { code: 'Digit3', label: '3', shiftLabel: '#' },
      { code: 'Digit4', label: '4', shiftLabel: '$' },
      { code: 'Digit5', label: '5', shiftLabel: '%' },
      { code: 'Digit6', label: '6', shiftLabel: '^' },
      { code: 'Digit7', label: '7', shiftLabel: '&' },
      { code: 'Digit8', label: '8', shiftLabel: '*' },
      { code: 'Digit9', label: '9', shiftLabel: '(' },
      { code: 'Digit0', label: '0', shiftLabel: ')' },
      { code: 'Minus', label: '[', shiftLabel: '{' },
      { code: 'Equal', label: ']', shiftLabel: '}' },
      { code: 'Backspace', label: 'Backspace', width: 2.0, type: 'action' }
    ],
    // Row 2
    [
      { code: 'Tab', label: 'Tab', width: 1.5, type: 'action' },
      { code: 'KeyQ', label: "'", shiftLabel: '"' },
      { code: 'KeyW', label: ',', shiftLabel: '<' },
      { code: 'KeyE', label: '.', shiftLabel: '>' },
      { code: 'KeyR', label: 'p', shiftLabel: 'P' },
      { code: 'KeyT', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyY', label: 'f', shiftLabel: 'F' },
      { code: 'KeyU', label: 'g', shiftLabel: 'G' },
      { code: 'KeyI', label: 'c', shiftLabel: 'C' },
      { code: 'KeyO', label: 'r', shiftLabel: 'R' },
      { code: 'KeyP', label: 'l', shiftLabel: 'L' },
      { code: 'BracketLeft', label: '/', shiftLabel: '?' },
      { code: 'BracketRight', label: '=', shiftLabel: '+' },
      { code: 'Backslash', label: '\\', shiftLabel: '|', width: 1.5 }
    ],
    // Row 3
    [
      { code: 'CapsLock', label: 'Caps Lock', width: 1.85, type: 'action' },
      { code: 'KeyA', label: 'a', shiftLabel: 'A' },
      { code: 'KeyS', label: 'o', shiftLabel: 'O' },
      { code: 'KeyD', label: 'e', shiftLabel: 'E' },
      { code: 'KeyF', label: 'u', shiftLabel: 'U' },
      { code: 'KeyG', label: 'i', shiftLabel: 'I' },
      { code: 'KeyH', label: 'd', shiftLabel: 'D' },
      { code: 'KeyJ', label: 'h', shiftLabel: 'H' },
      { code: 'KeyK', label: 't', shiftLabel: 'T' },
      { code: 'KeyL', label: 'n', shiftLabel: 'N' },
      { code: 'Semicolon', label: 's', shiftLabel: 'S' },
      { code: 'Quote', label: '-', shiftLabel: '_' },
      { code: 'Enter', label: 'Enter', width: 2.15, type: 'action' }
    ],
    // Row 4
    [
      { code: 'ShiftLeft', label: 'Shift', width: 2.35, type: 'action' },
      { code: 'KeyZ', label: ';', shiftLabel: ':' },
      { code: 'KeyX', label: 'q', shiftLabel: 'Q' },
      { code: 'KeyC', label: 'j', shiftLabel: 'J' },
      { code: 'KeyV', label: 'k', shiftLabel: 'K' },
      { code: 'KeyB', label: 'x', shiftLabel: 'X' },
      { code: 'KeyN', label: 'b', shiftLabel: 'B' },
      { code: 'KeyM', label: 'm', shiftLabel: 'M' },
      { code: 'Comma', label: 'w', shiftLabel: 'W' },
      { code: 'Period', label: 'v', shiftLabel: 'V' },
      { code: 'Slash', label: 'z', shiftLabel: 'Z' },
      { code: 'ShiftRight', label: 'Shift', width: 2.65, type: 'action' }
    ],
    // Row 5
    [
      { code: 'ControlLeft', label: 'Ctrl', width: 1.5, type: 'action' },
      { code: 'MetaLeft', label: 'Win', width: 1.25, type: 'action' },
      { code: 'AltLeft', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'Space', label: ' ', width: 6.25, type: 'space' },
      { code: 'AltRight', label: 'Alt', width: 1.25, type: 'action' },
      { code: 'MetaRight', label: 'Fn', width: 1.25, type: 'action' },
      { code: 'ControlRight', label: 'Ctrl', width: 1.5, type: 'action' }
    ]
  ],

  programmer: [
    // Row 1 - Common coding operators & braces
    [
      { code: 'Backquote', label: '`', shiftLabel: '~' },
      { code: 'Digit1', label: 'const', shiftLabel: 'const', width: 1.25, type: 'keyword' },
      { code: 'Digit2', label: 'let', shiftLabel: 'let', width: 1.0, type: 'keyword' },
      { code: 'Digit3', label: 'function', shiftLabel: 'function', width: 1.5, type: 'keyword' },
      { code: 'Digit4', label: '=>', shiftLabel: '=>', width: 1.0, type: 'symbol' },
      { code: 'Digit5', label: 'console.log(', shiftLabel: 'console.log(', width: 2.0, type: 'keyword' },
      { code: 'Digit6', label: '{', shiftLabel: '}' },
      { code: 'Digit7', label: '[', shiftLabel: ']' },
      { code: 'Digit8', label: '(', shiftLabel: ')' },
      { code: 'Digit9', label: '<', shiftLabel: '>' },
      { code: 'Digit0', label: '&&', shiftLabel: '||', type: 'symbol' },
      { code: 'Minus', label: '===', shiftLabel: '!==', type: 'symbol' },
      { code: 'Equal', label: '=', shiftLabel: '+' },
      { code: 'Backspace', label: 'Backspace', width: 1.5, type: 'action' }
    ],
    // Row 2 - Standard QWERTY core but with symbols shift-layered
    [
      { code: 'Tab', label: 'Tab', width: 1.25, type: 'action' },
      { code: 'KeyQ', label: 'q', shiftLabel: 'Q' },
      { code: 'KeyW', label: 'w', shiftLabel: 'W' },
      { code: 'KeyE', label: 'e', shiftLabel: 'E' },
      { code: 'KeyR', label: 'r', shiftLabel: 'R' },
      { code: 'KeyT', label: 't', shiftLabel: 'T' },
      { code: 'KeyY', label: 'y', shiftLabel: 'Y' },
      { code: 'KeyU', label: 'u', shiftLabel: 'U' },
      { code: 'KeyI', label: 'i', shiftLabel: 'I' },
      { code: 'KeyO', label: 'o', shiftLabel: 'O' },
      { code: 'KeyP', label: 'p', shiftLabel: 'P' },
      { code: 'BracketLeft', label: ';', shiftLabel: ':' },
      { code: 'BracketRight', label: '?', shiftLabel: '!' },
      { code: 'Backslash', label: '\\', shiftLabel: '|', width: 1.25 }
    ],
    // Row 3
    [
      { code: 'CapsLock', label: 'Caps Lock', width: 1.5, type: 'action' },
      { code: 'KeyA', label: 'a', shiftLabel: 'A' },
      { code: 'KeyS', label: 's', shiftLabel: 'S' },
      { code: 'KeyD', label: 'd', shiftLabel: 'D' },
      { code: 'KeyF', label: 'f', shiftLabel: 'F' },
      { code: 'KeyG', label: 'g', shiftLabel: 'G' },
      { code: 'KeyH', label: 'h', shiftLabel: 'H' },
      { code: 'KeyJ', label: 'j', shiftLabel: 'J' },
      { code: 'KeyK', label: 'k', shiftLabel: 'K' },
      { code: 'KeyL', label: 'l', shiftLabel: 'L' },
      { code: 'Semicolon', label: 'return', shiftLabel: 'return', width: 1.25, type: 'keyword' },
      { code: 'Quote', label: '"', shiftLabel: "'" },
      { code: 'Enter', label: 'Enter', width: 1.75, type: 'action' }
    ],
    // Row 4
    [
      { code: 'ShiftLeft', label: 'Shift', width: 1.75, type: 'action' },
      { code: 'KeyZ', label: 'z', shiftLabel: 'Z' },
      { code: 'KeyX', label: 'x', shiftLabel: 'X' },
      { code: 'KeyC', label: 'c', shiftLabel: 'C' },
      { code: 'KeyV', label: 'v', shiftLabel: 'V' },
      { code: 'KeyB', label: 'b', shiftLabel: 'B' },
      { code: 'KeyN', label: 'n', shiftLabel: 'N' },
      { code: 'KeyM', label: 'm', shiftLabel: 'M' },
      { code: 'Comma', label: ',', shiftLabel: '<' },
      { code: 'Period', label: '.', shiftLabel: '>' },
      { code: 'Slash', label: '/', shiftLabel: '*' },
      { code: 'ShiftRight', label: 'Shift', width: 2.25, type: 'action' }
    ],
    // Row 5
    [
      { code: 'ControlLeft', label: 'Ctrl', width: 1.25, type: 'action' },
      { code: 'MetaLeft', label: 'Win', width: 1.0, type: 'action' },
      { code: 'AltLeft', label: 'Alt', width: 1.0, type: 'action' },
      { code: 'Space', label: ' ', width: 5.5, type: 'space' },
      { code: 'AltRight', label: 'Alt', width: 1.0, type: 'action' },
      { code: 'MetaRight', label: 'Fn', width: 1.0, type: 'action' },
      { code: 'ControlRight', label: 'Ctrl', width: 1.25, type: 'action' }
    ]
  ],

  numpad: [
    [
      { code: 'NumLock', label: 'Num Lk', width: 1.0, type: 'action' },
      { code: 'NumpadDivide', label: '/', shiftLabel: '/' },
      { code: 'NumpadMultiply', label: '*', shiftLabel: '*' },
      { code: 'Backspace', label: '⌫', width: 1.0, type: 'action' }
    ],
    [
      { code: 'Numpad7', label: '7', shiftLabel: 'Home' },
      { code: 'Numpad8', label: '8', shiftLabel: '↑' },
      { code: 'Numpad9', label: '9', shiftLabel: 'PgUp' },
      { code: 'NumpadSubtract', label: '-', shiftLabel: '-' }
    ],
    [
      { code: 'Numpad4', label: '4', shiftLabel: '←' },
      { code: 'Numpad5', label: '5', shiftLabel: '5' },
      { code: 'Numpad6', label: '6', shiftLabel: '→' },
      { code: 'NumpadAdd', label: '+', shiftLabel: '+' }
    ],
    [
      { code: 'Numpad1', label: '1', shiftLabel: 'End' },
      { code: 'Numpad2', label: '2', shiftLabel: '↓' },
      { code: 'Numpad3', label: '3', shiftLabel: 'PgDn' },
      { code: 'NumpadEnter', label: 'Enter', width: 1.0, type: 'action' }
    ],
    [
      { code: 'Numpad0', label: '0', shiftLabel: 'Ins', width: 2.0 },
      { code: 'NumpadDecimal', label: '.', shiftLabel: 'Del' }
    ]
  ],

  emoji: [
    [
      { code: 'Emoji1', label: '😀', shiftLabel: '😃' },
      { code: 'Emoji2', label: '😂', shiftLabel: '🤣' },
      { code: 'Emoji3', label: '😊', shiftLabel: '😇' },
      { code: 'Emoji4', label: '😍', shiftLabel: '🥰' },
      { code: 'Emoji5', label: '😘', shiftLabel: '😗' },
      { code: 'Emoji6', label: '😜', shiftLabel: '🤪' },
      { code: 'Emoji7', label: '😎', shiftLabel: '🤓' },
      { code: 'Emoji8', label: '🥳', shiftLabel: '🤠' },
      { code: 'Emoji9', label: '😡', shiftLabel: '🤬' },
      { code: 'Emoji10', label: '😭', shiftLabel: '😢' },
      { code: 'Backspace', label: 'Backspace', width: 2.0, type: 'action' }
    ],
    [
      { code: 'Emoji11', label: '👍', shiftLabel: '👎' },
      { code: 'Emoji12', label: '👊', shiftLabel: '👋' },
      { code: 'Emoji13', label: '👏', shiftLabel: '🙌' },
      { code: 'Emoji14', label: '🤝', shiftLabel: '🤞' },
      { code: 'Emoji15', label: '🙏', shiftLabel: '💪' },
      { code: 'Emoji16', label: '🔥', shiftLabel: '✨' },
      { code: 'Emoji17', label: '🎉', shiftLabel: '🎈' },
      { code: 'Emoji18', label: '💡', shiftLabel: '💻' },
      { code: 'Emoji19', label: '🚀', shiftLabel: '🛸' },
      { code: 'Emoji20', label: '🌟', shiftLabel: '⭐' },
      { code: 'EmojiTab', label: 'Tab', width: 1.5, type: 'action' }
    ],
    [
      { code: 'Emoji21', label: '❤️', shiftLabel: '💔' },
      { code: 'Emoji22', label: '💯', shiftLabel: '💢' },
      { code: 'Emoji23', label: '☕', shiftLabel: '🍵' },
      { code: 'Emoji24', label: '🍕', shiftLabel: '🍔' },
      { code: 'Emoji25', label: '🎨', shiftLabel: '🎭' },
      { code: 'Emoji26', label: '🎮', shiftLabel: '🕹️' },
      { code: 'Emoji27', label: '🎵', shiftLabel: '🎶' },
      { code: 'Emoji28', label: '🌍', shiftLabel: '🌎' },
      { code: 'Emoji29', label: '🐶', shiftLabel: '🐱' },
      { code: 'Emoji30', label: '🦄', shiftLabel: '🐉' },
      { code: 'EmojiEnter', label: 'Enter', width: 2.0, type: 'action' }
    ]
  ]
};

// Map code back to physical/display properties for quick lookup if needed
window.keyboardLayouts = keyboardLayouts;
