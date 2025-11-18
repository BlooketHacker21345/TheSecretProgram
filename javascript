import { firstNames } from './data/first-names.js';
// ... existing code ...
    databaseSearch: document.getElementById('database-search-screen'),
};

let currentScreen = 'login';
// ... existing code ...
const integrityCheckButton = document.getElementById('settings-integrity-check');
const integrityOutput = document.getElementById('integrity-output');

function applyTheme(theme) {
    document.body.className = `theme-${theme}`;
    if (animationsEnabled) {
        document.body.classList.add('animations-enabled');
    }
    if (localStorage.getItem('doxxnet_scanlines_off') === 'true') {
        document.body.classList.add('scanlines-off');
    }
    themeSelect.value = theme;
}

themeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    localStorage.setItem('doxxnet_theme', theme);
    applyTheme(theme);
});

typingSpeedInput.addEventListener('input', (e) => {
// ... existing code ...
    localStorage.setItem('doxxnet_typing_speed', globalTypingSpeed);
});

scanlinesToggle.addEventListener('change', (e) => {
    const isDisabled = !e.target.checked;
    localStorage.setItem('doxxnet_scanlines_off', isDisabled);
    document.body.classList.toggle('scanlines-off', isDisabled);
});

scareToggle.addEventListener('change', (e) => {
    localStorage.setItem('doxxnet_scare_mode', e.target.checked);
});

animationToggle.addEventListener('change', (e) => {
    animationsEnabled = e.target.checked;
    localStorage.setItem('doxxnet_animations_enabled', animationsEnabled);
    document.body.classList.toggle('animations-enabled', animationsEnabled);
});

integrityCheckButton.addEventListener('click', async () => {
    integrityOutput.innerHTML = '';
// ... existing code ...
    integrityCheckButton.disabled = false;
});

clearCacheButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all settings? The page will reload.')) {
        localStorage.clear();
        window.location.reload();
    }
});

function loadSettings() {
    const savedTheme = localStorage.getItem('doxxnet_theme') || 'hacker';

    globalTypingSpeed = parseInt(localStorage.getItem('doxxnet_typing_speed') || '40', 10);
    typingSpeedInput.value = globalTypingSpeed;

    const scanlinesOff = localStorage.getItem('doxxnet_scanlines_off') === 'true';
    scanlinesToggle.checked = !scanlinesOff;

    const scareMode = localStorage.getItem('doxxnet_scare_mode') === 'true';
    scareToggle.checked = scareMode;

    animationsEnabled = localStorage.getItem('doxxnet_animations_enabled') !== 'false';
    animationToggle.checked = animationsEnabled;

    applyTheme(savedTheme);
}


// --- LOGIN LOGIC ---
verifyButton.addEventListener('click', async () => {
// ... existing code ...

