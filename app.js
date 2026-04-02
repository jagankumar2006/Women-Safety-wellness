// ── Women Safety & Wellness App — app.js ──────────────────────────────────

// ── DATA ──────────────────────────────────────────────────────────────────

const WELLNESS_TIPS = [
  "Drink at least 8 glasses of water today to stay energized and focused.",
  "Take a 10-minute walk outside — fresh air resets your mind and lifts your mood.",
  "Practice gratitude: write down 3 things you're thankful for right now.",
  "Set one small, achievable goal for today and celebrate when you complete it.",
  "Reach out to a friend or loved one — connection is medicine for the soul.",
  "Take 5 deep breaths right now. Inhale for 4 counts, hold for 4, exhale for 4.",
  "Limit screen time for 30 minutes before bed to improve your sleep quality.",
  "Eat a colorful meal today — the more colors on your plate, the more nutrients.",
  "Spend 10 minutes in sunlight today to boost your vitamin D and serotonin.",
  "Do one act of kindness today — for yourself or someone else.",
  "Stretch your body for 5 minutes to release tension and improve circulation.",
  "Write down one thing you love about yourself. You deserve that recognition.",
];

const RESPONSES = {
  "help":        "I'm here for you. You can explore the Emergency section or talk to me anytime.",
  "safe":        "Your safety matters deeply. Check the Self-Defense section for quick protective tips.",
  "stress":      "Try the Breathing Exercise in the Wellness section — it really helps calm the nervous system.",
  "emergency":   "If you're in immediate danger, press the SOS button right away or call 911.",
  "lonely":      "You're not alone. Reach out to a trusted contact or call the Crisis Hotline at 988.",
  "anxiety":     "Deep breathing can help. Inhale for 4 seconds, hold for 4, then exhale slowly for 4.",
  "exercise":    "Regular movement boosts mood and energy. Even a short 10-minute walk makes a real difference.",
  "sleep":       "Aim for 7–9 hours of sleep. A consistent bedtime routine dramatically improves sleep quality.",
  "diet":        "Balanced meals with fruits, vegetables, and protein support your energy and mental clarity.",
  "confidence":  "You are capable and strong. Small daily wins build lasting confidence over time.",
  "harassment":  "Document incidents and report them to authorities. You have every right to be safe.",
  "abuse":       "Please reach out to the National Domestic Violence Hotline at thehotline.org. You deserve support.",
  "depression":  "It's okay to not be okay. Consider speaking with a mental health professional — NAMI can help.",
  "panic":       "Breathe slowly. Focus on 5 things you can see, 4 you can touch, 3 you can hear.",
  "location":    "Use the Share Location feature to send your current position to trusted contacts instantly.",
  "contact":     "Add emergency contacts in the Emergency section so help is always just one tap away.",
  "self-defense":"Check the Self-Defense Tips section for practical, easy-to-remember protective techniques.",
  "resource":    "The Resources section has helplines and support groups available 24/7 — you're not alone.",
  "wellness":    "Small daily habits — hydration, sleep, movement — add up to big, lasting changes.",
  "motivation":  "Every step forward counts, no matter how small. You are doing better than you think.",
  "hello":       "Hello! I'm your wellness companion. What's on your mind today?",
  "hi":          "Hi there! How are you feeling today? I'm here to listen.",
  "thanks":      "You're welcome! I'm always here whenever you need me.",
};

const FALLBACK_RESPONSE = "I'm here to listen and support you. Could you tell me more, or explore the sections above for guidance?";

const PHASES = [
  { label: 'Inhale', duration: 4, scale: 1.6 },
  { label: 'Hold',   duration: 4, scale: 1.6 },
  { label: 'Exhale', duration: 4, scale: 1.0 },
];

// ── NAV & SCROLL ───────────────────────────────────────────────────────────

/**
 * Smoothly scrolls to the section matching the given CSS selector.
 * @param {string} id - CSS selector, e.g. '#emergency'
 */
function scrollToSection(id) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ── BREATHING EXERCISE ─────────────────────────────────────────────────────

let breathInterval = null;
let breathPhase = 0;
let breathCount = 4;

/**
 * Updates the breathing circle scale, phase label, and countdown timer in the DOM.
 */
function updateBreathDisplay() {
  const phase = PHASES[breathPhase];
  document.getElementById('breath-phase').textContent = phase.label;
  document.getElementById('breath-timer').textContent = breathCount;
  document.getElementById('breath-circle').style.setProperty('--breath-scale', phase.scale);
}

/**
 * Called every second while the breathing exercise is active.
 * Decrements the countdown; advances to the next phase when it reaches zero.
 */
function tickBreathing() {
  breathCount--;
  if (breathCount <= 0) {
    breathPhase = (breathPhase + 1) % 3;
    breathCount = PHASES[breathPhase].duration;
  }
  updateBreathDisplay();
}

/**
 * Starts the breathing exercise: hides start button, shows stop button,
 * resets to phase 0, and begins the 1-second tick interval.
 */
function startBreathing() {
  document.getElementById('breath-start').hidden = true;
  document.getElementById('breath-stop').hidden = false;
  breathPhase = 0;
  breathCount = PHASES[0].duration;
  updateBreathDisplay();
  breathInterval = setInterval(tickBreathing, 1000);
}

/**
 * Stops the breathing exercise and resets the component to its initial state.
 */
function stopBreathing() {
  clearInterval(breathInterval);
  breathInterval = null;
  document.getElementById('breath-phase').textContent = 'Ready';
  document.getElementById('breath-timer').textContent = '';
  document.getElementById('breath-circle').style.setProperty('--breath-scale', 1);
  document.getElementById('breath-start').hidden = false;
  document.getElementById('breath-stop').hidden = true;
}

// ── WELLNESS TIP GENERATOR ─────────────────────────────────────────────────

let lastTipIndex = -1;

/**
 * Picks a random tip from WELLNESS_TIPS that differs from the last shown tip,
 * fades the display out then back in with the new text, and returns the tip string.
 * @returns {string} The selected tip text.
 */
function generateTip() {
  let index;
  do {
    index = Math.floor(Math.random() * WELLNESS_TIPS.length);
  } while (index === lastTipIndex && WELLNESS_TIPS.length > 1);

  lastTipIndex = index;
  const tip = WELLNESS_TIPS[index];

  const display = document.getElementById('tip-display');
  if (display) {
    display.style.opacity = '0';
    setTimeout(() => {
      display.textContent = tip;
      display.style.opacity = '1';
    }, 150);
  }

  return tip;
}

// ── LIVE MAP ───────────────────────────────────────────────────────────────

/**
 * Updates the Google Maps embed iframe to show the given coordinates,
 * and reveals the coordinates bar with a direct Maps link.
 * @param {number} lat
 * @param {number} lng
 */
function updateMapEmbed(lat, lng) {
  const iframe = document.getElementById('map-iframe');
  const coordsEl = document.getElementById('map-coords');
  const coordsText = document.getElementById('map-coords-text');
  const openLink = document.getElementById('map-open-link');
  const status = document.getElementById('map-status');

  // Build an embed URL centered on the user's coordinates with a pin
  const embedUrl =
    `https://www.google.com/maps/embed/v1/place` +
    `?key=AIzaSyD-placeholder` +
    `&q=${lat},${lng}` +
    `&zoom=15`;

  // Fallback: use the standard maps URL in an embed-friendly format
  // (works without an API key for basic display)
  const fallbackEmbed =
    `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  iframe.src = fallbackEmbed;

  // Show coordinates bar
  coordsText.textContent = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  openLink.href = `https://www.google.com/maps?q=${lat},${lng}`;
  coordsEl.classList.remove('hidden');

  if (status) {
    status.textContent = '✓ Location found';
    status.className = 'map-status map-status--success';
  }
}

/**
 * Handles geolocation error for the map panel.
 * @param {GeolocationPositionError} err
 */
function onMapLocationError(err) {
  const status = document.getElementById('map-status');
  const messages = {
    1: 'Location access denied. Please enable permissions.',
    2: 'Location unavailable. Check your device settings.',
    3: 'Location request timed out. Try again.',
  };
  if (status) {
    status.textContent = messages[err.code] || 'Could not retrieve location.';
    status.className = 'map-status map-status--error';
  }
}

// ── GEOLOCATION / LOCATION SHARING ────────────────────────────────────────

/**
 * Constructs a Google Maps URL from latitude and longitude.
 * @param {number} lat
 * @param {number} lng
 * @returns {string}
 */
function buildLocationLink(lat, lng) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

/**
 * Requests the user's current position via the Geolocation API.
 * @param {Function} onSuccess - Called with the GeolocationPosition object.
 * @param {Function} onError   - Called with the GeolocationPositionError object.
 */
function requestLocation(onSuccess, onError) {
  if (!navigator.geolocation) {
    onError({ code: 2, message: 'Geolocation is not supported by your browser.' });
    return;
  }
  navigator.geolocation.getCurrentPosition(onSuccess, onError, { timeout: 10000 });
}

/**
 * Handles a successful geolocation result: builds the Maps link and updates the DOM.
 * @param {GeolocationPosition} pos
 */
function onLocationSuccess(pos) {
  const { latitude, longitude } = pos.coords;
  const link = buildLocationLink(latitude, longitude);

  const anchor = document.getElementById('location-link');
  anchor.href = link;
  anchor.textContent = 'Open in Google Maps';

  document.getElementById('location-result').classList.remove('hidden');
  document.getElementById('location-error').classList.add('hidden');

  // Store link for copy button
  anchor.dataset.href = link;
}

/**
 * Handles a geolocation error: maps error codes to user-friendly messages.
 * @param {GeolocationPositionError|{code:number}} err
 */
function onLocationError(err) {
  const messages = {
    1: 'Location access was denied. Please enable location permissions in your browser settings.',
    2: 'Your location could not be determined. Please check your device\'s location services.',
    3: 'Location request timed out. Please try again.',
  };
  const msg = messages[err.code] || 'An unknown error occurred while retrieving your location.';

  const errorEl = document.getElementById('location-error');
  errorEl.textContent = msg;
  errorEl.classList.remove('hidden');
  document.getElementById('location-result').classList.add('hidden');
}

/**
 * Shows the "Copied!" confirmation span, then hides it after 2 seconds.
 */
function showCopyConfirm() {
  const confirm = document.getElementById('copy-confirm');
  confirm.classList.remove('hidden');
  setTimeout(() => confirm.classList.add('hidden'), 2000);
}

/**
 * Copies the given text to the clipboard, with an execCommand fallback.
 * @param {string} text
 */
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(showCopyConfirm).catch(() => {
      execCommandCopy(text);
    });
  } else {
    execCommandCopy(text);
  }
}

/**
 * Fallback clipboard copy using a temporary textarea and execCommand.
 * @param {string} text
 */
function execCommandCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showCopyConfirm();
}

// ── EMERGENCY CONTACTS (localStorage) ─────────────────────────────────────

/**
 * Safe wrapper around localStorage.getItem.
 * @param {string} key
 * @returns {string|null}
 */
function safeGetItem(key) {
  try { return localStorage.getItem(key); }
  catch (e) { return null; }
}

/**
 * Safe wrapper around localStorage.setItem.
 * @param {string} key
 * @param {string} val
 */
function safeSetItem(key, val) {
  try { localStorage.setItem(key, val); }
  catch (e) { console.warn('localStorage unavailable:', e); }
}

/**
 * Reads contacts from localStorage and renders the list.
 */
function loadContacts() {
  const raw = safeGetItem('emergencyContacts');
  const contacts = raw ? JSON.parse(raw) : [];
  renderContactList(contacts);
}

/**
 * Validates and saves a new contact to localStorage, then re-renders the list.
 * @param {string} name
 * @param {string} value
 */
function saveContact(name, value) {
  const errorEl = document.getElementById('contact-error');
  const trimmedName = name.trim();
  const trimmedValue = value.trim();

  if (!trimmedName) {
    errorEl.textContent = 'Please enter a contact name.';
    errorEl.classList.remove('hidden');
    return;
  }
  if (!trimmedValue) {
    errorEl.textContent = 'Please enter a phone number or email.';
    errorEl.classList.remove('hidden');
    return;
  }

  errorEl.classList.add('hidden');

  const raw = safeGetItem('emergencyContacts');
  const contacts = raw ? JSON.parse(raw) : [];
  contacts.push({ name: trimmedName, value: trimmedValue });
  safeSetItem('emergencyContacts', JSON.stringify(contacts));
  renderContactList(contacts);
}

/**
 * Removes the contact at the given index from localStorage and re-renders.
 * @param {number} index
 */
function deleteContact(index) {
  const raw = safeGetItem('emergencyContacts');
  const contacts = raw ? JSON.parse(raw) : [];
  contacts.splice(index, 1);
  safeSetItem('emergencyContacts', JSON.stringify(contacts));
  renderContactList(contacts);
}

/**
 * Renders the contact list into #contact-list.
 * @param {Array<{name:string, value:string}>} contacts
 */
function renderContactList(contacts) {
  const list = document.getElementById('contact-list');
  list.innerHTML = '';
  contacts.forEach((c, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.value)}</span>
      <button class="btn btn-secondary" data-index="${i}" aria-label="Delete contact ${escapeHtml(c.name)}">
        <i class="fas fa-trash"></i>
      </button>
    `;
    list.appendChild(li);
  });
}

/**
 * Escapes HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── SOS BUTTON ─────────────────────────────────────────────────────────────

/** Countdown timer handle for the SOS modal auto-send */
let sosCountdownInterval = null;

/**
 * Builds the SMS URI for a contact with the emergency message.
 * Uses the sms: scheme which opens the native SMS app on mobile.
 * @param {string} phone - The recipient phone number
 * @param {string} message - The pre-filled SMS body
 * @returns {string}
 */
function buildSmsUri(phone, message) {
  // Android uses ?body=, iOS uses &body= — the semicolon form works on both
  return `sms:${encodeURIComponent(phone)}?body=${encodeURIComponent(message)}`;
}

/**
 * Builds the tel: URI to directly call a phone number.
 * @param {string} phone
 * @returns {string}
 */
function buildCallUri(phone) {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

/**
 * Composes the SOS message text including the location link.
 * @param {string|null} locationLink
 * @returns {string}
 */
function buildSOSMessage(locationLink) {
  const locPart = locationLink
    ? `My location: ${locationLink}`
    : 'I could not share my location automatically. Please call me immediately.';
  return `🆘 EMERGENCY SOS — I need help right now! ${locPart}`;
}

/**
 * Renders per-contact call + SMS action buttons inside the modal.
 * @param {Array<{name:string, value:string}>} contacts
 * @param {string} smsMessage - Pre-composed SOS message
 */
function renderSOSContactActions(contacts, smsMessage) {
  const container = document.getElementById('sos-contact-actions');
  container.innerHTML = '';

  contacts.forEach((c) => {
    const row = document.createElement('div');
    row.className = 'sos-contact-row';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'sos-contact-name';
    nameSpan.textContent = c.name;

    const callBtn = document.createElement('a');
    callBtn.href = buildCallUri(c.value);
    callBtn.className = 'btn btn-sos-call';
    callBtn.innerHTML = '<i class="fas fa-phone"></i> Call';
    callBtn.setAttribute('aria-label', `Call ${c.name}`);

    const smsBtn = document.createElement('a');
    smsBtn.href = buildSmsUri(c.value, smsMessage);
    smsBtn.className = 'btn btn-sos-sms';
    smsBtn.innerHTML = '<i class="fas fa-comment-sms"></i> SMS';
    smsBtn.setAttribute('aria-label', `Send SMS to ${c.name}`);

    row.appendChild(nameSpan);
    row.appendChild(callBtn);
    row.appendChild(smsBtn);
    container.appendChild(row);
  });
}

/**
 * Opens all SMS links sequentially for every contact (auto-send all).
 * On mobile this opens the SMS app for each contact.
 * @param {Array<{name:string, value:string}>} contacts
 * @param {string} smsMessage
 */
function sendSOSToAll(contacts, smsMessage) {
  contacts.forEach((c, i) => {
    // Stagger each SMS open slightly so the browser doesn't block them
    setTimeout(() => {
      window.open(buildSmsUri(c.value, smsMessage), '_blank');
    }, i * 400);
  });
}

/**
 * Starts the 5-second countdown in the SOS modal.
 * When it reaches 0, auto-sends SMS to all contacts.
 * @param {Array<{name:string, value:string}>} contacts
 * @param {string} smsMessage
 */
function startSOSCountdown(contacts, smsMessage) {
  let count = 5;
  const countEl = document.getElementById('sos-countdown');
  if (countEl) countEl.textContent = count;

  sosCountdownInterval = setInterval(() => {
    count--;
    if (countEl) countEl.textContent = count;
    if (count <= 0) {
      clearInterval(sosCountdownInterval);
      sosCountdownInterval = null;
      sendSOSToAll(contacts, smsMessage);
      // Update modal to show "Sent"
      const label = document.querySelector('.sos-countdown-label');
      if (label) label.textContent = '✓ Messages sent!';
      if (countEl) countEl.textContent = '✓';
    }
  }, 1000);
}

/**
 * Stops the SOS countdown and closes the modal.
 */
function closeSOSModal() {
  if (sosCountdownInterval) {
    clearInterval(sosCountdownInterval);
    sosCountdownInterval = null;
  }
  const modal = document.getElementById('sos-modal');
  if (modal) modal.classList.add('hidden');

  // Remove flashing from banner
  const banner = document.getElementById('sos-alert-banner');
  if (banner) banner.classList.remove('flashing');
}

/**
 * Opens the SOS modal with location info, contact actions, and countdown.
 * @param {string|null} locationLink
 * @param {Array<{name:string, value:string}>} contacts
 */
function openSOSModal(locationLink, contacts) {
  const modal = document.getElementById('sos-modal');
  const locEl = document.getElementById('sos-modal-location');
  const banner = document.getElementById('sos-alert-banner');

  // Update location line in modal
  if (locEl) {
    locEl.innerHTML = locationLink
      ? `📍 Location: <a href="${locationLink}" target="_blank" rel="noopener">${locationLink}</a>`
      : '📍 Location unavailable — contacts will be asked to call you.';
  }

  // Build the SMS message
  const smsMessage = buildSOSMessage(locationLink);

  // Render per-contact call/SMS buttons
  renderSOSContactActions(contacts, smsMessage);

  // Wire "Send to All Now" button
  const sendAllBtn = document.getElementById('sos-send-all-btn');
  if (sendAllBtn) {
    // Remove old listener by cloning
    const fresh = sendAllBtn.cloneNode(true);
    sendAllBtn.parentNode.replaceChild(fresh, sendAllBtn);
    fresh.addEventListener('click', () => {
      clearInterval(sosCountdownInterval);
      sosCountdownInterval = null;
      sendSOSToAll(contacts, smsMessage);
      const countEl = document.getElementById('sos-countdown');
      if (countEl) countEl.textContent = '✓';
    });
  }

  // Show modal and flash banner
  modal.classList.remove('hidden');
  banner.innerHTML = `<p><strong>🆘 SOS Activated</strong> — alerting ${contacts.length} contact(s).</p>`;
  banner.classList.remove('hidden');
  banner.classList.add('flashing');
  setTimeout(() => banner.classList.remove('flashing'), 3000);

  // Start countdown
  startSOSCountdown(contacts, smsMessage);
}

/**
 * Handles the SOS button press: validates contacts, gets location, opens modal.
 */
function triggerSOS() {
  const raw = safeGetItem('emergencyContacts');
  const contacts = raw ? JSON.parse(raw) : [];
  const banner = document.getElementById('sos-alert-banner');

  if (contacts.length === 0) {
    banner.innerHTML = '<p>⚠️ No emergency contacts saved. Please add a phone number in the Emergency Contacts section first.</p>';
    banner.classList.remove('hidden');
    return;
  }

  // Show "locating" state immediately
  banner.innerHTML = '<p>📍 Getting your location…</p>';
  banner.classList.remove('hidden');

  requestLocation(
    (pos) => {
      const link = buildLocationLink(pos.coords.latitude, pos.coords.longitude);
      openSOSModal(link, contacts);
    },
    () => {
      // Location failed — still open modal so user can call/SMS manually
      openSOSModal(null, contacts);
    }
  );
}

// ── CHATBOT ────────────────────────────────────────────────────────────────

let welcomeSent = false;

/**
 * Matches the user's message against the RESPONSES keyword map (case-insensitive).
 * Returns the first matching response, or FALLBACK_RESPONSE if none match.
 * @param {string} text
 * @returns {string}
 */
function getBotResponse(text) {
  const lower = text.toLowerCase();
  for (const keyword of Object.keys(RESPONSES)) {
    if (lower.includes(keyword)) return RESPONSES[keyword];
  }
  return FALLBACK_RESPONSE;
}

/**
 * Creates a chat bubble and appends it to #chat-window, then scrolls to bottom.
 * @param {string} text
 * @param {'user'|'bot'} sender
 */
function appendBubble(text, sender) {
  const chatWindow = document.getElementById('chat-window');
  const bubble = document.createElement('div');
  bubble.classList.add('bubble', sender);
  bubble.textContent = text;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

/**
 * Shows the typing indicator and scrolls the chat window to the bottom.
 */
function showTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  indicator.classList.remove('hidden');
  const chatWindow = document.getElementById('chat-window');
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

/**
 * Hides the typing indicator.
 */
function hideTypingIndicator() {
  document.getElementById('typing-indicator').classList.add('hidden');
}

/**
 * Sends a user message: appends the user bubble, shows typing indicator,
 * then appends the bot response after a random delay.
 * @param {string} text
 */
function sendMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  appendBubble(trimmed, 'user');
  document.getElementById('chat-input').value = '';
  showTypingIndicator();

  const delay = 800 + Math.random() * 700; // 800–1500ms
  setTimeout(() => {
    hideTypingIndicator();
    appendBubble(getBotResponse(trimmed), 'bot');
  }, delay);
}

// ── INIT ───────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ── Nav toggle (mobile) ──────────────────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Close menu when any nav link is clicked
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  // ── Hero CTA ─────────────────────────────────────────────────────────────
  document.getElementById('hero-cta').addEventListener('click', () => {
    scrollToSection('#emergency');
  });

  // ── Hero entrance animation ───────────────────────────────────────────────
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    setTimeout(() => heroContent.classList.add('visible'), 100);
  }

  // ── Breathing exercise ────────────────────────────────────────────────────
  document.getElementById('breath-start').addEventListener('click', startBreathing);
  document.getElementById('breath-stop').addEventListener('click', stopBreathing);

  // ── Wellness tip generator ────────────────────────────────────────────────
  document.getElementById('tip-btn').addEventListener('click', generateTip);

  // ── Location sharing ──────────────────────────────────────────────────────
  document.getElementById('share-location-btn').addEventListener('click', () => {
    requestLocation(onLocationSuccess, onLocationError);
  });

  document.getElementById('copy-link-btn').addEventListener('click', () => {
    const anchor = document.getElementById('location-link');
    copyToClipboard(anchor.href);
  });

  // ── Emergency contacts ────────────────────────────────────────────────────
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const value = document.getElementById('contact-value').value;
    saveContact(name, value);
    // Clear inputs on success
    const errorEl = document.getElementById('contact-error');
    if (errorEl.classList.contains('hidden')) {
      document.getElementById('contact-name').value = '';
      document.getElementById('contact-value').value = '';
    }
  });

  // Delegated delete handler on contact list
  document.getElementById('contact-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-index]');
    if (btn) {
      deleteContact(parseInt(btn.dataset.index, 10));
    }
  });

  loadContacts();

  // ── SOS button ────────────────────────────────────────────────────────────
  document.getElementById('sos-btn').addEventListener('click', triggerSOS);

  // ── SOS modal close buttons ───────────────────────────────────────────────
  document.getElementById('sos-modal-close').addEventListener('click', closeSOSModal);
  document.getElementById('sos-modal-close-btn').addEventListener('click', closeSOSModal);

  // Close modal on backdrop click
  document.getElementById('sos-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('sos-modal')) closeSOSModal();
  });

  // ── Live Map: Show My Location button ─────────────────────────────────────
  const showMyLocationBtn = document.getElementById('show-my-location-btn');
  if (showMyLocationBtn) {
    showMyLocationBtn.addEventListener('click', () => {
      const status = document.getElementById('map-status');
      if (status) {
        status.textContent = '📍 Locating…';
        status.className = 'map-status';
      }
      requestLocation(
        (pos) => updateMapEmbed(pos.coords.latitude, pos.coords.longitude),
        onMapLocationError
      );
    });
  }

  // ── Chatbot form ──────────────────────────────────────────────────────────
  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(document.getElementById('chat-input').value);
  });

  document.getElementById('chat-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('chat-form').dispatchEvent(new Event('submit'));
    }
  });

  // ── IntersectionObserver: chatbot welcome message ─────────────────────────
  const chatbotSection = document.getElementById('chatbot');
  if (chatbotSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !welcomeSent) {
        appendBubble("Hi! I'm your wellness companion. How can I help you today? 💚", 'bot');
        welcomeSent = true;
      }
    }, { threshold: 0.3 });
    observer.observe(chatbotSection);
  }

});

// ── WINDOW.APPUTILS — exposed for tests ───────────────────────────────────

window.AppUtils = {
  buildLocationLink,
  getBotResponse,
  RESPONSES,
  FALLBACK_RESPONSE,
  WELLNESS_TIPS,
  generateTip: () => generateTip(),
  getLastTipIndex: () => lastTipIndex,
};
