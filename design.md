# Design Document — Women Safety & Wellness App

## Overview

A fully client-side, single-page web application (SPA) that delivers women's safety and wellness tools through a polished, accessible UI. No build step, no backend, no frameworks — just `index.html`, `style.css`, and `app.js` loaded directly in the browser.

The app is divided into thematic sections rendered in one HTML document. JavaScript handles all interactivity: geolocation, localStorage persistence, chatbot logic, breathing exercise timers, and tip generation. CSS handles all visual effects: glassmorphism cards, animations, responsive grid/flex layouts, and the SOS pulse.

### Design Goals

- Zero dependencies that require a build step (CDN links for fonts/icons only)
- All state lives in the DOM or `localStorage` — no in-memory global store beyond simple JS variables
- Progressive enhancement: core content readable without JS; interactive features layer on top
- Accessible color contrast ratios on the teal/lavender/navy palette

---

## Architecture

### File Structure

```
/
├── index.html      # Single HTML document; all sections, semantic markup
├── style.css       # All styles: layout, palette, animations, responsive breakpoints
└── app.js          # All JavaScript: feature modules as IIFE or plain functions
```

### Section Layout (DOM order)

```
<nav>                   Fixed navbar with anchor links
<section#hero>          Hero / landing
<section#health>        Physical Health Tips
<section#wellness>      Mental Wellness + Breathing Exercise
<section#tips>          Daily Wellness Tips Generator
<section#emergency>     Emergency Safety (SOS Modal + Location + Contacts)
<section#map>           Live Location Map (Google Maps embed)
<section#emergency-numbers> Indian Emergency Numbers Directory
<section#chatbot>       AI Chatbot
<section#selfdefense>   Self-Defense Tips
<section#resources>     Resource Links
<section#contact>       Contact / Help
<footer>                Copyright
```

### JavaScript Module Boundaries

Each feature is implemented as a self-contained block inside `app.js`, separated by comment banners. No ES module syntax is used (avoids CORS issues when opening `index.html` directly from the filesystem).

```
// ── NAV & SCROLL ──────────────────────────────────────────
// ── HERO ANIMATION ────────────────────────────────────────
// ── CARD HOVER (delegated) ────────────────────────────────
// ── BREATHING EXERCISE ────────────────────────────────────
// ── WELLNESS TIP GENERATOR ────────────────────────────────
// ── LIVE MAP ──────────────────────────────────────────────
// ── GEOLOCATION / LOCATION SHARING ───────────────────────
// ── EMERGENCY CONTACTS (localStorage) ────────────────────
// ── SOS BUTTON & MODAL ────────────────────────────────────
// ── CHATBOT ───────────────────────────────────────────────
// ── INTERSECTION OBSERVER (chatbot welcome) ───────────────
// ── INIT ──────────────────────────────────────────────────
```

---

## Components and Interfaces

### 1. Fixed Navbar

- `<nav class="navbar">` with `position: fixed; top: 0; z-index: 1000`
- Anchor `<a href="#section-id">` links; smooth scroll via `scroll-behavior: smooth` on `<html>`
- On mobile (< 600px): hamburger toggle button shows/hides a vertical menu via a `.open` class toggled by JS

### 2. Hero Section

- Full-viewport-height `<section id="hero">` with a CSS gradient background (teal → navy)
- `<h1>` tagline (≤ 15 words) + `<p>` subtitle + CTA `<button>` that calls `scrollToSection('#emergency')`
- Entrance animation: `.hero-content` starts with `opacity: 0; transform: translateY(30px)` and transitions to visible via a CSS class `.visible` added by JS on `DOMContentLoaded` (within 1 s)

### 3. Physical Health Tips Cards

- CSS Grid container: `grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))`
- Each card: `<div class="tip-card">` with emoji icon, `<h3>` title, `<p>` description
- Hover: `.tip-card:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.18); }`
- Glassmorphism style: `background: rgba(255,255,255,0.12); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);`

### 4. Breathing Exercise Component

HTML structure:
```html
<div id="breathing-box">
  <div id="breath-circle"></div>
  <p id="breath-phase">Ready</p>
  <p id="breath-timer"></p>
  <button id="breath-start">Start</button>
  <button id="breath-stop" hidden>Stop</button>
</div>
```

JS interface:
```
startBreathing()   — begins the phase cycle, updates DOM every second
stopBreathing()    — clears interval, resets DOM to initial state
tickBreathing()    — called each second; decrements counter, advances phase
```

CSS animation: `#breath-circle` scales between `scale(1)` and `scale(1.6)` using a CSS custom property `--breath-scale` updated by JS, driven by a `transition: transform 4s ease-in-out`.

### 5. Daily Wellness Tips Generator

HTML:
```html
<div id="tip-generator">
  <p id="tip-display">Click below for your daily tip.</p>
  <button id="tip-btn">Generate Tip</button>
</div>
```

JS interface:
```
generateTip()   — picks a random tip avoiding the last shown index, updates DOM with fade
```

### 6. Emergency Safety — Location Sharing

HTML:
```html
<button id="share-location-btn">Share Location</button>
<div id="location-result" hidden>
  <a id="location-link" href="#" target="_blank"></a>
  <button id="copy-link-btn">Copy Link</button>
  <span id="copy-confirm" hidden>Copied!</span>
</div>
<p id="location-error" hidden></p>
```

JS interface:
```
requestLocation()          — calls navigator.geolocation.getCurrentPosition
onLocationSuccess(pos)     — builds Google Maps URL, renders anchor
onLocationError(err)       — renders descriptive error message
copyLocationLink()         — navigator.clipboard.writeText, shows confirm
```

### 7. Emergency Contacts Manager

HTML:
```html
<form id="contact-form">
  <input id="contact-name" placeholder="Name" />
  <input type="tel" id="contact-value" placeholder="Phone Number" />
  <button type="submit">Add Contact</button>
  <p id="contact-error" hidden></p>
</form>
<ul id="contact-list"></ul>
```

JS interface:
```
loadContacts()             — reads localStorage, renders list
saveContact(name, value)   — validates, appends to array, persists, re-renders
deleteContact(index)       — removes from array, persists, re-renders
renderContactList(contacts)— builds <li> elements with delete buttons
```

### 8. SOS Button and Modal

HTML:
```html
<button id="sos-btn" aria-label="SOS Emergency Button">🆘 SOS</button>
<div id="sos-alert-banner" hidden></div>

<!-- SOS Modal -->
<div id="sos-modal" class="sos-modal hidden" role="dialog" aria-modal="true">
  <div class="sos-modal-inner glass-card">
    <div class="sos-modal-header">
      <span class="sos-modal-icon">🆘</span>
      <h3 id="sos-modal-title">SOS Activated</h3>
      <button id="sos-modal-close">✕</button>
    </div>
    <p id="sos-modal-location"></p>
    <div class="sos-countdown-wrap">
      <span id="sos-countdown">5</span>
    </div>
    <div id="sos-contact-actions"></div>
    <div class="sos-modal-footer">
      <button id="sos-send-all-btn">Send to All Now</button>
      <button id="sos-modal-close-btn">Cancel</button>
    </div>
  </div>
</div>
```

JS interface:
```
triggerSOS()                        — validates contacts, requests location, opens modal
openSOSModal(locationLink, contacts)— renders modal with location, contact rows, starts countdown
buildSOSMessage(locationLink)       — returns pre-composed SMS body string
buildSmsUri(phone, message)         — returns sms:{phone}?body={encoded message}
buildCallUri(phone)                 — returns tel:{phone}
renderSOSContactActions(contacts, smsMessage) — builds per-contact Call + SMS button rows
startSOSCountdown(contacts, msg)    — 5s interval; auto-sends SMS on 0
sendSOSToAll(contacts, msg)         — opens sms: URI for each contact with staggered setTimeout
closeSOSModal()                     — clears countdown, hides modal
```

CSS:
- `#sos-btn { animation: pulse 1.2s infinite; }` — `@keyframes pulse` scales and glows red
- `.sos-modal` — `position: fixed; inset: 0; z-index: 2000; backdrop-filter: blur(4px)`
- `.sos-countdown` — large red number with `@keyframes countPulse` scale animation
- `.btn-sos-call` — green background, `tel:` link styled as button
- `.btn-sos-sms` — teal background, `sms:` link styled as button

### 9. Live Map Component

HTML:
```html
<section id="map">
  <div class="map-wrapper glass-card">
    <iframe id="map-iframe" src="https://maps.google.com/maps?q=20.5937,78.9629&z=5&output=embed"></iframe>
    <div class="map-controls">
      <button id="show-my-location-btn">Show My Location</button>
      <span id="map-status"></span>
    </div>
    <div id="map-coords" class="hidden">
      <span id="map-coords-text"></span>
      <a id="map-open-link" target="_blank">Open in Google Maps</a>
    </div>
  </div>
</section>
```

JS interface:
```
updateMapEmbed(lat, lng)    — sets iframe src to maps.google.com/maps?q={lat},{lng}&z=15&output=embed,
                              updates coords text and open link, shows success status
onMapLocationError(err)     — maps error codes to descriptive status messages
```

### 10. Indian Emergency Numbers Directory

HTML: `<section id="emergency-numbers">` containing 8+ `<a href="tel:{number}" class="emergency-number-card glass-card">` elements.

Each card structure:
```html
<a href="tel:112" class="emergency-number-card glass-card">
  <span class="en-icon">🚨</span>
  <div class="en-body">
    <h3 class="en-name">National Emergency</h3>
    <p class="en-desc">Police, Fire & Ambulance</p>
    <span class="en-number">112</span>
  </div>
  <span class="en-call-badge"><i class="fas fa-phone"></i> Call</span>
</a>
```

Numbers included: 112, 1091, 181, 100, 101, 102, 1098, 9152987821 (iCall).

CSS: `.emergency-number-card:hover` applies `translateY(-4px)` and a red-tinted box-shadow.

### 9. AI Chatbot

HTML:
```html
<div id="chat-window"></div>
<div id="typing-indicator" hidden>
  <span></span><span></span><span></span>
</div>
<form id="chat-form">
  <input id="chat-input" placeholder="Ask me anything..." />
  <button type="submit">Send</button>
</form>
```

JS interface:
```
sendMessage(text)          — appends user bubble, triggers bot response
getBotResponse(text)       — keyword matching, returns response string
appendBubble(text, sender) — creates <div class="bubble user|bot">, scrolls into view
showTypingIndicator()      — reveals indicator
hideTypingIndicator()      — hides indicator
```

### 10. IntersectionObserver — Chatbot Welcome

```js
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !welcomeSent) {
    appendBubble("Hi! I'm here to support you. How can I help?", 'bot');
    welcomeSent = true;
  }
}, { threshold: 0.3 });
observer.observe(document.getElementById('chatbot'));
```

---

## Data Models

### Emergency Contacts — localStorage Schema

Key: `"emergencyContacts"`  
Value: JSON-serialized array of contact objects.

```json
[
  { "name": "Mum", "value": "9876543210" },
  { "name": "Priya", "value": "9123456789" }
]
```

Constraints:
- `name`: non-empty string (trimmed)
- `value`: non-empty phone number string (trimmed); input uses `type="tel"` for mobile keyboard
- Maximum practical entries: unlimited (UI supports at least 3 per requirement)

Read on page load via `JSON.parse(localStorage.getItem('emergencyContacts') || '[]')`.  
Written on every add/delete via `localStorage.setItem('emergencyContacts', JSON.stringify(contacts))`.

### Wellness Tips Pool — In-Memory Array

```js
const WELLNESS_TIPS = [
  "Drink at least 8 glasses of water today.",
  "Take a 10-minute walk outside to reset your mind.",
  "Practice gratitude: write down 3 things you're thankful for.",
  // ... 10+ entries total
];
```

State tracked: `let lastTipIndex = -1;` — prevents consecutive repeats.

### Chatbot Response Map — In-Memory Object

```js
const RESPONSES = {
  "help":        "I'm here for you. You can explore the Emergency section or talk to me.",
  "safe":        "Your safety matters. Check the Self-Defense section for quick tips.",
  "stress":      "Try the Breathing Exercise in the Wellness section — it really helps.",
  "emergency":   "If you're in immediate danger, press the SOS button right away.",
  "lonely":      "You're not alone. Reach out to a trusted contact or a helpline.",
  "anxiety":     "Deep breathing can help. Inhale for 4 seconds, hold, then exhale slowly.",
  "exercise":    "Regular movement boosts mood. Even a short walk makes a difference.",
  "sleep":       "Aim for 7–9 hours. A consistent bedtime routine improves sleep quality.",
  "diet":        "Balanced meals with fruits, vegetables, and protein support your energy.",
  "confidence":  "You are capable and strong. Small daily wins build lasting confidence.",
  "harassment":  "Document incidents and report to authorities. You have the right to be safe.",
  "abuse":       "Please reach out to a helpline. You deserve support and safety.",
  "depression":  "It's okay to not be okay. Consider speaking with a mental health professional.",
  "panic":       "Breathe slowly. Focus on 5 things you can see, 4 you can touch, 3 you can hear.",
  "location":    "Use the Share Location feature to send your position to trusted contacts.",
  "contact":     "Add emergency contacts in the Emergency section so help is always ready.",
  "self-defense":"Check the Self-Defense Tips section for practical techniques.",
  "resource":    "The Resources section has helplines and support groups available 24/7.",
  "wellness":    "Small daily habits — hydration, sleep, movement — add up to big changes.",
  "motivation":  "Every step forward counts, no matter how small. Keep going.",
  "hello":       "Hello! I'm your wellness companion. What's on your mind?",
  "hi":          "Hi there! How are you feeling today?",
  "thanks":      "You're welcome! I'm always here if you need me.",
};
```

Matching algorithm (case-insensitive, first-match):
```js
function getBotResponse(text) {
  const lower = text.toLowerCase();
  for (const keyword of Object.keys(RESPONSES)) {
    if (lower.includes(keyword)) return RESPONSES[keyword];
  }
  return "I'm here to listen. Could you tell me more, or explore the sections above for support?";
}
```

### Breathing Exercise State — Module-Scoped Variables

```js
let breathInterval = null;   // setInterval handle
let breathPhase = 0;         // 0=inhale, 1=hold, 2=exhale
let breathCount = 4;         // seconds remaining in current phase
const PHASES = [
  { label: 'Inhale', duration: 4, scale: 1.6 },
  { label: 'Hold',   duration: 4, scale: 1.6 },
  { label: 'Exhale', duration: 4, scale: 1.0 },
];
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Health Tip Card Completeness

*For any* tip card rendered in the Physical Health Tips section, the card element must contain a non-empty title element, a non-empty description element, and an icon or emoji element.

**Validates: Requirements 3.2**

---

### Property 2: Breathing Phase Cycle Order

*For any* activation of the Breathing Exercise, the sequence of phase labels displayed must follow the repeating cycle: "Inhale" → "Hold" → "Exhale" → "Inhale" → ... with no phase skipped or reordered.

**Validates: Requirements 4.3**

---

### Property 3: Breathing Display Accuracy

*For any* active phase of the Breathing Exercise, the displayed phase label must exactly match the current phase name, and the displayed countdown must equal the remaining seconds in that phase.

**Validates: Requirements 4.4**

---

### Property 4: Breathing Start-Stop Round Trip

*For any* state of the Breathing Exercise, starting and then immediately stopping must return the component to its initial state (phase label "Ready", no countdown visible, start button shown, stop button hidden, circle at default scale).

**Validates: Requirements 4.5**

---

### Property 5: Wellness Tips Pool Integrity and No-Repeat

*For any* sequence of tip generations: (a) the WELLNESS_TIPS pool must contain at least 10 entries that are all unique strings, (b) every displayed tip must be a member of the pool, and (c) no two consecutively displayed tips may be the same tip.

**Validates: Requirements 5.1, 5.2, 5.3**

---

### Property 6: Location URL Format Correctness

*For any* latitude/longitude pair returned by the Geolocation API, the constructed URL must exactly match the format `https://www.google.com/maps?q={latitude},{longitude}` with the numeric values substituted verbatim.

**Validates: Requirements 6.3**

---

### Property 7: Location Success Renders Anchor and Copy Button

*For any* successful geolocation position, calling `onLocationSuccess` must make the location anchor element visible with the correct `href` and make the "Copy Link" button visible.

**Validates: Requirements 6.4**

---

### Property 8: Geolocation Error Shows Descriptive Message

*For any* error object returned by the Geolocation API (permission denied, position unavailable, timeout), the error message displayed to the user must be non-empty and must not be a raw error code.

**Validates: Requirements 6.6**

---

### Property 9: Valid Contact Saved and Rendered

*For any* contact submission where both name and value are non-empty strings (after trimming), the contact must be appended to the localStorage array and a corresponding list item must appear in the rendered contact list.

**Validates: Requirements 7.3, 7.5**

---

### Property 10: Invalid Contact Rejected with Error

*For any* contact submission where name is empty, or value is empty (after trimming), the submission must be rejected: no new entry is added to localStorage, and an inline validation error message must be displayed.

**Validates: Requirements 7.4**

---

### Property 11: Contact Deletion Removes from List and Storage

*For any* saved emergency contact, clicking its delete control must remove it from the rendered list and from the `emergencyContacts` array in localStorage, such that the contact no longer appears after a page reload.

**Validates: Requirements 7.6**

---

### Property 12: Contact Persistence Round Trip

*For any* set of emergency contacts saved to localStorage, reloading the page (re-running `loadContacts()`) must restore exactly those contacts — no more, no fewer — in the rendered list.

**Validates: Requirements 7.7**

---

### Property 13: SOS Alert Contains Location Link and All Contact Names

*For any* set of saved emergency contacts and any successfully obtained location, the SOS alert message must contain the full Location_Link string and the name of every saved contact.

**Validates: Requirements 8.3**

---

### Property 14: SOS with No Contacts Shows Warning (Edge Case)

*When* the emergency contacts array is empty and the SOS button is activated, the system must display a warning message prompting the user to add contacts, and must not display a simulated alert.

**Validates: Requirements 8.5**

---

### Property 15: SOS Geolocation Failure Graceful Degradation (Edge Case)

*When* the Geolocation API returns an error during SOS activation, the system must still display the simulated alert banner and include a note that the location could not be retrieved, rather than silently failing.

**Validates: Requirements 8.6**

---

### Property 16: Chatbot Keyword Matching is Case-Insensitive

*For any* user message string that contains a keyword from the RESPONSES map (in any combination of upper and lower case), `getBotResponse` must return the response mapped to that keyword.

**Validates: Requirements 9.3, 9.4**

---

### Property 17: Chatbot Fallback for Unmatched Input

*For any* user message string that contains no substring matching any key in the RESPONSES map, `getBotResponse` must return the default fallback message string.

**Validates: Requirements 9.5**

---

### Property 18: Chat Bubble Alignment by Sender

*For any* call to `appendBubble(text, sender)`, the created bubble element must have the CSS class `"user"` when sender is `"user"` and the CSS class `"bot"` when sender is `"bot"`, and never both simultaneously.

**Validates: Requirements 9.6**

---

### Property 19: Self-Defense Tip Completeness

*For any* tip element rendered in the Self-Defense Tips section, the element must contain a non-empty title and a non-empty description of one to two sentences.

**Validates: Requirements 10.2**

---

### Property 20: Resource Entry Completeness

*For any* resource entry rendered in the Resources section, the entry must contain a non-empty name, a non-empty description, and either a clickable anchor element or a visible phone number string.

**Validates: Requirements 11.2**

---

### Property 21: External Resource Links Open in New Tab

*For any* anchor element in the Resources section that links to an external URL, the element must have `target="_blank"` set.

**Validates: Requirements 11.3**

---

### Property 22: SOS Modal Opens on Valid Contacts

*When* at least one emergency contact is saved and the SOS button is activated, the SOS modal must become visible (not have the `hidden` class) and must contain at least one contact action row.

**Validates: Requirements 8.3**

---

### Property 23: SOS SMS URI Format Correctness

*For any* phone number string and any message string, `buildSmsUri(phone, message)` must return a string that starts with `sms:` and contains the URL-encoded message body.

**Validates: Requirements 8.5**

---

### Property 24: SOS Call URI Format Correctness

*For any* phone number string, `buildCallUri(phone)` must return a string that starts with `tel:` and contains the phone number with whitespace stripped.

**Validates: Requirements 8.5**

---

### Property 25: Location Map Embed URL Format

*For any* latitude/longitude pair, `updateMapEmbed` must set the iframe `src` to a URL containing `maps.google.com/maps` with the `q={lat},{lng}` parameter and `output=embed`.

**Validates: Requirements 8a.3**

---

### Property 26: Emergency Number Card Tap-to-Call

*For any* emergency number card rendered in the Emergency Numbers section, the card's `href` attribute must start with `tel:` and the displayed number text must be non-empty.

**Validates: Requirements 8b.3**

---

## Error Handling

### Geolocation Errors

The browser Geolocation API returns three error codes. Each maps to a user-friendly message:

| Code | Constant | Displayed Message |
|------|----------|-------------------|
| 1 | PERMISSION_DENIED | "Location access was denied. Please enable location permissions in your browser settings." |
| 2 | POSITION_UNAVAILABLE | "Your location could not be determined. Please check your device's location services." |
| 3 | TIMEOUT | "Location request timed out. Please try again." |

Both the "Share Location" flow and the SOS flow use the same error handler. During SOS, the alert banner is still shown with the note: *"(Location unavailable — please share your location manually.)"*

### Emergency Contact Validation Errors

Validation runs on form submit before any localStorage write:
- Empty name → show `"Please enter a contact name."` in `#contact-error`
- Empty value → show `"Please enter a phone number or email."` in `#contact-error`
- Error element is hidden again on the next valid submission

### Clipboard API Fallback

`navigator.clipboard.writeText` is async and may be unavailable in non-HTTPS contexts. Fallback:
```js
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(showCopyConfirm);
  } else {
    // Fallback: select a temporary textarea
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showCopyConfirm();
  }
}
```

### localStorage Errors

`localStorage` can throw in private browsing mode or when storage quota is exceeded. All reads/writes are wrapped:
```js
function safeSetItem(key, value) {
  try { localStorage.setItem(key, value); }
  catch (e) { console.warn('localStorage unavailable:', e); }
}
function safeGetItem(key) {
  try { return localStorage.getItem(key); }
  catch (e) { return null; }
}
```

### Chatbot Input Validation

Empty or whitespace-only messages are rejected before processing: the send handler trims the input and returns early if the result is empty, preventing blank bubbles.

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are required. They are complementary:
- Unit tests verify specific examples, edge cases, and integration points
- Property-based tests verify universal correctness across randomized inputs

### Property-Based Testing Library

**Target language**: JavaScript (vanilla, no build step)  
**Library**: [fast-check](https://github.com/dubzzz/fast-check) loaded via CDN in the test HTML file.

Each property-based test must run a minimum of **100 iterations** (fast-check default is 100; set explicitly via `{ numRuns: 100 }`).

Each test must include a comment tag in the format:
```
// Feature: women-safety-wellness-app, Property N: <property_text>
```

### Unit Test Examples

These cover structural checks, specific examples, and edge cases:

- Hero section is the first `<section>` in DOM order
- Hero tagline word count ≤ 15
- RESPONSES object has ≥ 20 keys
- WELLNESS_TIPS array has ≥ 10 entries
- Resources section contains ≥ 5 entries
- Resources section contains at least one entry with a phone number pattern
- Contact/Help section appears before `<footer>` in DOM order
- SOS with empty contacts array shows warning (edge case — Property 14)
- SOS with geolocation error still shows alert banner (edge case — Property 15)
- Enter key in chat input submits the message
- Chatbot welcome message fires once on IntersectionObserver trigger

### Property-Based Test Specifications

Each correctness property maps to exactly one property-based test:

```
// Feature: women-safety-wellness-app, Property 1: Health Tip Card Completeness
fc.assert(fc.property(fc.integer({min:0, max:tipCards.length-1}), (i) => {
  const card = tipCards[i];
  return card.querySelector('.card-title')?.textContent.trim().length > 0
      && card.querySelector('.card-desc')?.textContent.trim().length > 0
      && card.querySelector('.card-icon')?.textContent.trim().length > 0;
}), { numRuns: 100 });

// Feature: women-safety-wellness-app, Property 5: Wellness Tips Pool Integrity and No-Repeat
fc.assert(fc.property(fc.integer({min:2, max:20}), (n) => {
  lastTipIndex = -1;
  const shown = Array.from({length: n}, () => generateTip());
  const allInPool = shown.every(t => WELLNESS_TIPS.includes(t));
  const noConsecutiveRepeat = shown.every((t,i) => i === 0 || t !== shown[i-1]);
  return allInPool && noConsecutiveRepeat;
}), { numRuns: 100 });

// Feature: women-safety-wellness-app, Property 6: Location URL Format Correctness
fc.assert(fc.property(
  fc.float({min:-90, max:90}), fc.float({min:-180, max:180}),
  (lat, lng) => {
    const url = buildLocationLink(lat, lng);
    return url === `https://www.google.com/maps?q=${lat},${lng}`;
  }
), { numRuns: 100 });

// Feature: women-safety-wellness-app, Property 16: Chatbot Keyword Matching is Case-Insensitive
fc.assert(fc.property(
  fc.constantFrom(...Object.keys(RESPONSES)),
  fc.string(),
  fc.string(),
  (keyword, prefix, suffix) => {
    const mixed = prefix + keyword.toUpperCase() + suffix;
    return getBotResponse(mixed) === RESPONSES[keyword];
  }
), { numRuns: 100 });

// Feature: women-safety-wellness-app, Property 17: Chatbot Fallback for Unmatched Input
fc.assert(fc.property(
  fc.string().filter(s => !Object.keys(RESPONSES).some(k => s.toLowerCase().includes(k))),
  (msg) => getBotResponse(msg) === FALLBACK_RESPONSE
), { numRuns: 100 });
```

### Test File Structure

```
/
├── index.html
├── style.css
├── app.js
└── tests/
    ├── test-runner.html   # Loads fast-check CDN + test files, runs in browser
    ├── unit.test.js       # Unit/example tests
    └── property.test.js   # Property-based tests (one per correctness property)
```

Tests run directly in the browser by opening `tests/test-runner.html` — no build step required.
