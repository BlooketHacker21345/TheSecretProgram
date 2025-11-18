import { firstNames } from './data/first-names.js';
import { locations } from './data/locations.js';

const screens = {
    login: document.getElementById('login-screen'),
    mainMenu: document.getElementById('main-menu'),
    settings: document.getElementById('settings-screen'),
    terminal: document.getElementById('terminal'),
    realisticDoxx: document.getElementById('realistic-doxx-screen'),
    ipTracker: document.getElementById('ip-tracker-screen'),
    databaseSearch: document.getElementById('database-search-screen'),
};

let currentScreen = 'login';
let animationsEnabled = true;
let globalTypingSpeed = 40;

// --- GLOBAL ELEMENTS ---
const accessCodeInput = document.getElementById('accessCode');
const verifyButton = document.getElementById('verify-button');
const loginOutput = document.getElementById('login-output');

// --- NAVIGATION ---
function showScreen(screenName) {
    if (animationsEnabled) {
        screens[currentScreen].classList.add('hidden');
        setTimeout(() => {
            Object.values(screens).forEach(screen => screen.style.display = 'none');
            screens[screenName].style.display = 'block';
            setTimeout(() => screens[screenName].classList.remove('hidden'), 20); // Pop-in effect
        }, 400);
    } else {
        Object.values(screens).forEach(screen => screen.style.display = 'none');
        screens[screenName].style.display = 'block';
        screens[screenName].classList.remove('hidden');
    }
    currentScreen = screenName;
}

// Menu Buttons
document.getElementById('menu-start-search').addEventListener('click', () => showScreen('terminal'));
document.getElementById('menu-realistic-doxx').addEventListener('click', () => showScreen('realisticDoxx'));
document.getElementById('menu-ip-tracker').addEventListener('click', () => showScreen('ipTracker'));
document.getElementById('menu-db-search').addEventListener('click', () => showScreen('databaseSearch'));
document.getElementById('menu-settings').addEventListener('click', () => showScreen('settings'));
document.getElementById('menu-logout').addEventListener('click', () => {
    showScreen('login');
    verifyButton.disabled = false;
    accessCodeInput.value = '';
    loginOutput.innerHTML = '';
});

// Back Buttons
document.getElementById('settings-back-button').addEventListener('click', () => showScreen('mainMenu'));
document.querySelectorAll('.back-button').forEach(button => {
    button.addEventListener('click', () => {
        // Clear previous output when going back
        const outputDiv = button.parentElement.querySelector('.output-container');
        if(outputDiv) outputDiv.innerHTML = '';
        showScreen('mainMenu');
    });
});

// Scare mode info button
document.getElementById('scare-info-icon').addEventListener('click', () => {
    alert('Scare Mode:\n\nWhen enabled, the system has a small chance to display unsettling messages during or after a search, designed to startle the user.');
});


// --- MAIN MENU STATS ---
function updateStats() {
    if (currentScreen === 'mainMenu') {
        document.getElementById('proxy-count').textContent = Math.floor(Math.random() * 20) + 120;
        document.getElementById('db-connections').textContent = (Math.floor(Math.random() * 100) + 4000).toLocaleString();
        document.getElementById('network-traffic').textContent = (Math.random() * 2 + 7).toFixed(2) + ' GB/s';
    }
}
setInterval(updateStats, 1500);


// --- SETTINGS LOGIC ---
const themeSelect = document.getElementById('theme-select');
const typingSpeedInput = document.getElementById('typing-speed');
const scanlinesToggle = document.getElementById('scanlines-toggle');
const scareToggle = document.getElementById('scare-toggle');
const animationToggle = document.getElementById('animation-toggle');
const clearCacheButton = document.getElementById('clear-cache-button');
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
    globalTypingSpeed = parseInt(e.target.value, 10);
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
    integrityCheckButton.disabled = true;
    await typeLine('> INITIATING SYSTEM INTEGRITY CHECK...', globalTypingSpeed, integrityOutput);
    await sleep(1000);
    await typeLine('> VERIFYING KERNEL MODULES... [OK]', globalTypingSpeed, integrityOutput);
    await sleep(500);
    await typeLine('> CHECKING PROXY ANONYMITY... [OK]', globalTypingSpeed, integrityOutput);
    await sleep(800);
    await typeLine('> SCANNING FOR ROOTKITS... [OK]', globalTypingSpeed, integrityOutput);
    await sleep(1000);
    await typeLine('> SYSTEM INTEGRITY VERIFIED. ALL SYSTEMS NOMINAL.', globalTypingSpeed, integrityOutput);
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
    const accessCode = accessCodeInput.value.trim();
    const username = 'Orbital';

    loginOutput.innerHTML = '';
    verifyButton.disabled = true;

    await typeLine('> INITIATING VERIFICATION SEQUENCE...', globalTypingSpeed, loginOutput);
    await sleep(500);
    await typeLine(`> ANALYZING SYSTEM USER...`, globalTypingSpeed, loginOutput);
    await sleep(500);
    await typeLine(`> USER IDENTIFIED: ${username}`, globalTypingSpeed, loginOutput);
    await sleep(500);
    await typeLine('> CHECKING ACCESS CODE: ************', globalTypingSpeed, loginOutput);
    await sleep(1000);

    if (accessCode === 'DoxxAccess2025') {
        await typeLine('> CREDENTIALS VALID.', globalTypingSpeed, loginOutput);
        await sleep(500);
        await typeLine('> ACCESS GRANTED. LOADING MAIN MENU...', globalTypingSpeed, loginOutput);
        await sleep(1000);
        showScreen('mainMenu');
    } else {
        await typeLine('> ERROR: INVALID CREDENTIALS.', globalTypingSpeed, loginOutput);
        await sleep(500);
        await typeLine('> ACCESS DENIED.', globalTypingSpeed, loginOutput);
        verifyButton.disabled = false;
        accessCodeInput.value = '';
    }
});


// --- STANDARD SEARCH LOGIC ---
const form = document.getElementById('doxx-form');
const lastNameInput = document.getElementById('lastName');
const countInput = document.getElementById('count');
const countValueSpan = document.getElementById('count-value');
const financialsInput = document.getElementById('includeFinancials');
const specifyAgeCheckbox = document.getElementById('specifyAge');
const forceDeceasedCheckbox = document.getElementById('forceDeceased');
const includeSocialsCheckbox = document.getElementById('includeSocials');
const searchCriminalCheckbox = document.getElementById('searchCriminal');
const flagSurveillanceCheckbox = document.getElementById('flagSurveillance');
const ageInputGroup = document.getElementById('age-input-group');
const ageInput = document.getElementById('age');
const outputDiv = document.getElementById('output');

specifyAgeCheckbox.addEventListener('change', () => {
    ageInputGroup.style.display = specifyAgeCheckbox.checked ? 'block' : 'none';
});
countInput.addEventListener('input', () => {
    countValueSpan.textContent = countInput.value;
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lastName = lastNameInput.value.trim();
    if (!lastName) return;
    const options = {
        count: parseInt(countInput.value, 10),
        includeFinancials: financialsInput.checked,
        specifyAge: specifyAgeCheckbox.checked,
        forceDeceased: forceDeceasedCheckbox.checked,
        includeSocials: includeSocialsCheckbox.checked,
        searchCriminal: searchCriminalCheckbox.checked,
        flagSurveillance: flagSurveillanceCheckbox.checked,
        targetAge: ageInput.value ? parseInt(ageInput.value, 10) : null,
    };
    startSearch(lastName, options);
});

async function startSearch(lastName, options) {
    outputDiv.innerHTML = '';
    form.querySelector('button').disabled = true;

    await typeLine('> Initializing DoxxNet sequence...', globalTypingSpeed, outputDiv);
    await sleep(500);
    await typeLine('> Accessing global personnel databases...', globalTypingSpeed, outputDiv);
    await sleep(1000);
    if (options.includeFinancials) {
        await typeLine('> Intercepting financial networks...', globalTypingSpeed, outputDiv);
        await sleep(1200);
    }
    if (options.searchCriminal) {
        await typeLine('> Cross-referencing with global criminal databases...', globalTypingSpeed, outputDiv);
        await sleep(1000);
    }
    await typeLine(`> Searching for target: ${lastName}...`, globalTypingSpeed, outputDiv);
    await sleep(1500);

    await typeLine(`> Target identified. Compiling ${options.count} potential matches...`, globalTypingSpeed, outputDiv);
    await sleep(500);

    for (let i = 0; i < options.count; i++) {
        const profileText = generateProfile(lastName, options.includeFinancials, options);
        await typeLine(profileText, 10, outputDiv);
        await sleep(200);
    }
    await typeLine(`> Search complete. ${options.count} matches compiled.`, globalTypingSpeed, outputDiv);
    
    if (scareToggle.checked && Math.random() < 0.25) {
        await sleep(2000);
        await typeLine('> They know you are watching.', 100, outputDiv);
    }

    form.querySelector('button').disabled = false;
    lastNameInput.value = '';
}


// --- REALISTIC DOXX LOGIC ---
const realisticForm = document.getElementById('realistic-doxx-form');
const rdOutput = document.getElementById('realistic-output');

realisticForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = realisticForm.querySelector('button');
    button.disabled = true;
    rdOutput.innerHTML = '';

    const data = {
        firstName: document.getElementById('rd-firstName').value.trim(),
        lastName: document.getElementById('rd-lastName').value.trim(),
        ageType: document.querySelector('input[name="age-type"]:checked').value,
        age: document.getElementById('rd-age').value.trim(),
        dob: document.getElementById('rd-dob').value.trim(),
        location: document.getElementById('rd-location').value.trim(),
        address: document.getElementById('rd-address').value.trim(),
        email: document.getElementById('rd-email').value.trim(),
        social: document.getElementById('rd-social').value.trim(),
        associates: document.getElementById('rd-associates').value.trim(),
    };

    if (!data.lastName && !data.firstName && !data.email && !data.social) {
        await typeLine("> ERROR: Insufficient data. Provide at least a name, email, or social handle.", globalTypingSpeed, rdOutput);
        button.disabled = false;
        return;
    }
    
    showLoader(rdOutput);
    await typeLine(`> Compiling data for target...`, globalTypingSpeed, rdOutput);
    await sleep(1000);
    await typeLine('> Submitting query to AI analysis engine [QuantumLeap v3.2]...', globalTypingSpeed, rdOutput);
    await sleep(1500);
    
    try {
        const profile = await generateRealisticProfile(data);
        hideLoader(rdOutput);
        rdOutput.innerHTML = ''; // Clear loading text
        await typeLine('> Analysis complete. Dossier compiled.', globalTypingSpeed, rdOutput);
        await sleep(500);
        await typeLine(profile, Math.min(15, globalTypingSpeed), rdOutput); // Type AI response a bit faster
    } catch (error) {
        hideLoader(rdOutput);
        console.error("AI Generation Error:", error);
        await typeLine(`> AI ENGINE ERROR: ${error.message}. Please try again.`, globalTypingSpeed, rdOutput);
    }

    if (scareToggle.checked) {
        await sleep(2000);
        await typeLine('\n> WARNING: High probability of subject awareness. Recommend termination of surveillance.', 80, rdOutput);
    }

    button.disabled = false;
});

async function generateRealisticProfile(data) {
    const userPrompt = `
Generate a realistic intelligence dossier based on the following known information about a target.
If a piece of information is missing, either omit it or create a plausible fabrication.
The tone should be that of a professional intelligence analyst's report.

Known Information:
- First Name: ${data.firstName || 'Unknown'}
- Last Name: ${data.lastName || 'Unknown'}
- Age Specification: ${data.ageType}, Age: ${data.age || 'Unknown'}
- Date of Birth: ${data.dob || 'Unknown'}
- Known Location: ${data.location || 'Unknown'}
- Known Address: ${data.address || 'Unknown'}
- Known Email: ${data.email || 'Unknown'}
- Social Media Handle: ${data.social || 'Unknown'}
- Known Associates: ${data.associates || 'Unknown'}

Structure the output into these sections:
1.  **SUBJECT IDENTIFICATION**: Name, DOB, Age, SSN, Current Address, Known Locations.
2.  **DIGITAL FOOTPRINT**: Known emails, social media profiles (with commentary on activity), estimated technical proficiency.
3.  **BEHAVIORAL ANALYSIS**: Inferred interests, personality traits, habits, and potential vulnerabilities based on the provided data.
4.  **ANALYST'S NOTE**: A concluding summary or assessment of the target.
`;

    const completion = await websim.chat.completions.create({
        messages: [
            {
                role: "system",
                content: "You are an AI model simulating an intelligence analysis system called 'QuantumLeap'. You generate detailed, realistic-sounding dossiers on individuals based on provided data points. Your tone is serious, analytical, and professional. You must follow the requested output structure precisely.",
            },
            { role: "user", content: userPrompt },
        ],
    });

    return completion.content;
}


// --- IP TRACKER LOGIC ---
const ipTrackerForm = document.getElementById('ip-tracker-form');
const ipTrackerOutput = document.getElementById('ip-tracker-output');

ipTrackerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ipAddress = document.getElementById('ip-address').value.trim();
    if (!ipAddress.match(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)) {
        ipTrackerOutput.innerHTML = '';
        await typeLine('> ERROR: Invalid IP address format.', globalTypingSpeed, ipTrackerOutput);
        return;
    }
    const button = ipTrackerForm.querySelector('button');
    button.disabled = true;
    ipTrackerOutput.innerHTML = '';

    await typeLine(`> Initializing trace route to ${ipAddress}...`, globalTypingSpeed, ipTrackerOutput);
    await sleep(500);
    await typeLine('> Bypassing firewall protocols...', globalTypingSpeed, ipTrackerOutput);
    await sleep(800);

    const hops = Math.floor(Math.random() * 5) + 8; // 8 to 12 hops
    for (let i = 1; i <= hops; i++) {
        const latency = (Math.random() * 80 + 10).toFixed(2);
        const hopIP = generateRandomIP();
        const location = (i === hops) ? getRandomItem(locations) : '...';
        await typeLine(`> ${i}\t${latency} ms\t${hopIP}\t${location}`, globalTypingSpeed, ipTrackerOutput);
        await sleep(Math.random() * 400 + 100);
    }

    await sleep(500);
    await typeLine(`> TRACE COMPLETE.`, globalTypingSpeed, ipTrackerOutput);
    await typeLine(`> Target location triangulated: ${getRandomItem(locations)}`, globalTypingSpeed, ipTrackerOutput);
    button.disabled = false;
});

// --- DATABASE SEARCH LOGIC ---
const dbSearchForm = document.getElementById('db-search-form');
const dbSearchOutput = document.getElementById('db-search-output');

dbSearchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const db = document.getElementById('db-select').value;
    const query = document.getElementById('db-query').value.trim();
    if (!query) return;

    const button = dbSearchForm.querySelector('button');
    button.disabled = true;
    dbSearchOutput.innerHTML = '';

    await typeLine(`> Connecting to secure database: ${db.toUpperCase()}...`, globalTypingSpeed, dbSearchOutput);
    await sleep(1000);
    await typeLine(`> Executing query for "${query}"...`, globalTypingSpeed, dbSearchOutput);
    showLoader(dbSearchOutput);
    await sleep(2000);
    hideLoader(dbSearchOutput);

    const resultCount = Math.floor(Math.random() * 4) + 1; // 1-4 results
    for (let i = 0; i < resultCount; i++) {
        const record = generateDbRecord(db, query);
        await typeLine(record, 10, dbSearchOutput);
    }
    await typeLine(`> Query complete. Found ${resultCount} matching records.`, globalTypingSpeed, dbSearchOutput);

    button.disabled = false;
});

function generateDbRecord(dbType, query) {
    const firstName = getRandomItem(firstNames);
    const lastName = query.split(' ').pop() || getRandomItem(firstNames); // crude, but works
    const dob = generateDOB();
    switch (dbType) {
        case 'dmv':
            return `> [DMV_RECORD] NAME: ${lastName.toUpperCase()}, ${firstName.toUpperCase()} | DOB: ${dob} | LICENSE: ${String(Math.random()).substring(2, 10)} | STATE: ${getRandomItem(locations).split(', ')[1]} | STATUS: VALID`;
        case 'watchlist':
            return `> [WATCHLIST_ENTRY] ID: ${String(Math.random()).substring(2, 12)} | NAME: ${firstName} ${lastName} | NATIONALITY: USA | REASON: Counter-Terrorism | RISK: HIGH`;
        case 'financial':
            return `> [FINCEN_FILE] ACC: ****${String(Math.random()).substring(2, 6)} | NAME: ${lastName}, ${firstName} | TRANSACTION: $${(Math.random() * 50000 + 10000).toFixed(2)} | FLAG: Suspicious Activity Report (SAR)`;
        case 'leaks':
            return `> [DATA_LEAK] SRC: WebMailProvider | USER: ${firstName.toLowerCase()}.${lastName.toLowerCase()}${dob.slice(-2)}@webmail.com | PASS_HASH: ${[...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
    }
    return '';
}


// --- UTILITY FUNCTIONS ---
function showLoader(container) {
    if (container.querySelector('.loader')) return;
    const loader = document.createElement('div');
    loader.className = 'loader';
    container.appendChild(loader);
    loader.style.display = 'block';
}

function hideLoader(container) {
    const loader = container.querySelector('.loader');
    if (loader) {
        loader.remove();
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeLine(text, speed, el) {
    const container = el;
    const line = document.createElement('p');
    line.classList.add('output-line');
    const textSpan = document.createElement('span');
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'cursor';
    line.appendChild(textSpan);
    line.appendChild(cursorSpan);
    el.appendChild(line);

    for (let i = 0; i < text.length; i++) {
        textSpan.textContent += text[i];
        if (container) container.scrollTop = container.scrollHeight;
        await sleep(speed > 0 ? (Math.random() * speed) : 0);
    }
    cursorSpan.remove(); // Remove cursor when line is done typing
}

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomIP() {
    return [...Array(4)].map(() => Math.floor(Math.random() * 256)).join('.');
}

function generateDOB(age = null) {
    let year;
    if (age) {
        const currentYear = new Date().getFullYear();
        year = currentYear - age;
    } else {
        year = Math.floor(Math.random() * (2005 - 1950 + 1)) + 1950;
    }
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${month}/${day}/${year}`;
}

function generateSSN() {
    const p1 = String(Math.floor(100 + Math.random() * 800)); // Avoid high numbers
    const p2 = String(Math.floor(10 + Math.random() * 90)).padStart(2, '0');
    const p3 = String(Math.floor(1000 + Math.random() * 9000)).padStart(4, '0');
    return `${p1}-${p2}-${p3}`;
}

function generateCreditCard() {
    const p1 = String(Math.floor(1000 + Math.random() * 9000));
    const p2 = String(Math.floor(1000 + Math.random() * 9000));
    const p3 = String(Math.floor(1000 + Math.random() * 9000));
    const p4 = String(Math.floor(1000 + Math.random() * 9000));
    return `${p1}-${p2}-${p3}-${p4}`;
}

function generateCVV() {
    return String(Math.floor(100 + Math.random() * 900));
}

function generateExpiryDate() {
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const year = new Date().getFullYear() % 100 + (Math.floor(Math.random() * 5) + 2);
    return `${month}/${year}`;
}

function generateProfile(lastName, includeFinancials, options) {
    const { specifyAge, targetAge, forceDeceased, includeSocials, searchCriminal, flagSurveillance } = options;
    const firstName = getRandomItem(firstNames);
    const location = getRandomItem(locations);
    const ip = generateRandomIP();
    let status = getRandomItem(['ONLINE', 'OFFLINE', 'SECURE', 'VULNERABLE']);
    let dob, age;
    const isDeceased = forceDeceased || (!specifyAge && !forceDeceased && Math.random() < 0.1);
    if (isDeceased) {
        status = 'DECEASED';
        age = (specifyAge && targetAge) ? targetAge + (Math.floor(Math.random() * 7) - 3) : Math.floor(Math.random() * 60) + 20;
        if (age < 1) age = 1; // prevent negative age
        dob = generateDOB(age + (Math.floor(Math.random() * 20) + 5));
    } else {
        if (specifyAge && targetAge) {
            age = targetAge + (Math.floor(Math.random() * 7) - 3); // Approx +/- 3 years
            if (age < 1) age = 1; // prevent negative age
            dob = generateDOB(age);
        } else {
            dob = generateDOB();
            age = new Date().getFullYear() - parseInt(dob.split('/')[2], 10);
        }
    }
    let profile = `
> Match Found: ${firstName} ${lastName}
  Status: [${status}]
  Est. Age: ${age}
  IP: ${ip}
  Location: ${location}`;
    if (includeFinancials) {
        profile += `
  DOB: ${dob}
  SSN: ${generateSSN()}`;
        if (status !== 'DECEASED') {
            profile += `
  [FINANCIALS]
    Card: ${generateCreditCard()}
    CVV: ${generateCVV()}
    Expires: ${generateExpiryDate()}`;
        }
    }
    if (includeSocials) {
        const socialPlatform = getRandomItem(['Twitter', 'Insta', 'Facebook', 'TikTok']);
        const handle = `${firstName}${lastName.slice(0, 3)}${dob.slice(-2)}`;
        profile += `
  [SOCIALS]
    ${socialPlatform}: @${handle}`;
    }
    if (searchCriminal) {
        const recordStatus = Math.random() < 0.2 ? `PRIORS FOUND (Misdemeanor: ${getRandomItem(['Theft', 'Assault', 'Vandalism'])})` : 'CLEAN';
         profile += `
  [CRIMINAL RECORD]
    Status: ${recordStatus}`;
    }
    if (flagSurveillance && status !== 'DECEASED') {
        profile += `
  [SURVEILLANCE]
    Status: ACTIVE`;
    }
    return profile;
}

// --- INITIALIZATION ---
loadSettings();
Object.values(screens).forEach(s => s.classList.add('hidden'));
showScreen('login');

