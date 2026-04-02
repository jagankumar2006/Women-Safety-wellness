# Implementation Plan: Women Safety & Wellness App

## Overview

Build a zero-dependency, single-page web app (`index.html`, `style.css`, `app.js`) with safety and wellness tools. All interactivity is vanilla JavaScript; all styling is plain CSS. Tests run in the browser via `tests/test-runner.html` using fast-check from CDN.

Sections (in DOM order): Hero → Physical Health → Mental Wellness → Daily Tips → Emergency Safety (SOS modal + location + contacts) → Live Map → Indian Emergency Numbers → AI Chatbot → Self-Defense → Resources → Contact/Help → Footer.

## Tasks

- [x] 1. Scaffold project files and HTML skeleton
  - Create `index.html` with `<!DOCTYPE html>`, `<meta charset>`, `<meta name="viewport">`, links to `style.css` and `app.js`
  - Add all semantic section elements in DOM order: `<nav>`, `<section id="hero">`, `<section id="health">`, `<section id="wellness">`, `<section id="tips">`, `<section id="emergency">`, `<section id="chatbot">`, `<section id="selfdefense">`, `<section id="resources">`, `<section id="contact">`, `<footer>`
  - Create empty `style.css` and `app.js` files
  - Create `tests/` directory with empty `test-runner.html`, `unit.test.js`, `property.test.js`
  - _Requirements: 1.1, 13.1, 13.2_

- [x] 2. CSS foundation — palette, reset, typography, glassmorphism utilities
  - [x] 2.1 Define CSS custom properties for the full color palette (teal, lavender, navy, white, gradients) and spacing/radius tokens
    - No pink colors; all interactive states use teal/lavender/navy
    - _Requirements: 1.4_
  - [x] 2.2 Write a minimal CSS reset (box-sizing, margin/padding zero, font inheritance) and base typography (font stack, line-height, heading sizes)
    - _Requirements: 13.1_
  - [x] 2.3 Write glassmorphism utility classes (`.glass-card`: `background: rgba(255,255,255,0.12)`, `backdrop-filter: blur(10px)`, `border: 1px solid rgba(255,255,255,0.2)`, `border-radius`)
    - _Requirements: 1.6_
  - [x] 2.4 Write responsive grid utility (`.grid-auto`: `display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem`) and flex utilities
    - _Requirements: 1.5_
  - [x] 2.5 Write global hover rules: button glow (`.btn:hover { box-shadow: 0 0 16px var(--teal); }`) and card lift (`.tip-card:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,0.18); }`)
    - _Requirements: 1.7, 1.8_
  - [x] 2.6 Write responsive breakpoints: single-column card grid below 600px, adjusted font sizes and padding below 600px and above 1024px
    - _Requirements: 1.5, 3.4_

- [x] 3. Fixed navbar with smooth scroll and mobile hamburger
  - [x] 3.1 Mark up `<nav class="navbar">` with anchor links to each section id; add `scroll-behavior: smooth` to `html` in CSS; style navbar as `position: fixed; top: 0; z-index: 1000` with teal/navy background
    - _Requirements: 1.2, 1.3_
  - [x] 3.2 Add hamburger `<button id="nav-toggle">` (visible only below 600px via CSS); in `app.js` toggle `.open` class on the nav menu on click; hide menu when a nav link is clicked
    - _Requirements: 1.2, 1.5_

- [x] 4. Hero section
  - [x] 4.1 Add `<h1>` tagline (≤ 15 words), `<p>` subtitle, and CTA `<button class="btn" id="hero-cta">` inside `<section id="hero">`; style section as full-viewport-height with teal→navy CSS gradient background
    - _Requirements: 2.1, 2.2, 2.3_
  - [x] 4.2 In CSS set `.hero-content { opacity: 0; transform: translateY(30px); transition: opacity 0.6s, transform 0.6s; }` and `.hero-content.visible { opacity: 1; transform: none; }`; in `app.js` on `DOMContentLoaded` add `.visible` within 1 s and wire CTA button to `scrollToSection('#emergency')`
    - _Requirements: 2.4, 2.3_

- [x] 5. Physical Health Tips section
  - [x] 5.1 Add 6+ `.tip-card` elements inside `<section id="health">`, each containing `<span class="card-icon">`, `<h3 class="card-title">`, `<p class="card-desc">`; apply `.grid-auto` and `.glass-card` classes
    - _Requirements: 3.1, 3.2_
  - [ ]* 5.2 Write property test for Health Tip Card Completeness
    - **Property 1: Health Tip Card Completeness**
    - **Validates: Requirements 3.2**

- [x] 6. Mental Wellness section and Breathing Exercise
  - [x] 6.1 Add `<section id="wellness">` with at least 3 calming tip elements (e.g., `.wellness-card` with icon + text)
    - _Requirements: 4.1_
  - [x] 6.2 Add the Breathing Exercise HTML structure (`#breathing-box`, `#breath-circle`, `#breath-phase`, `#breath-timer`, `#breath-start`, `#breath-stop`); style `#breath-circle` with CSS transition `transform 4s ease-in-out` driven by `--breath-scale` custom property
    - _Requirements: 4.2, 4.3_
  - [x] 6.3 Implement `startBreathing()`, `stopBreathing()`, `tickBreathing()` in `app.js` using `PHASES` array (`Inhale 4s / Hold 4s / Exhale 4s`); wire start/stop buttons
    - _Requirements: 4.3, 4.4, 4.5_
  - [ ]* 6.4 Write property test for Breathing Phase Cycle Order
    - **Property 2: Breathing Phase Cycle Order**
    - **Validates: Requirements 4.3**
  - [ ]* 6.5 Write property test for Breathing Display Accuracy
    - **Property 3: Breathing Display Accuracy**
    - **Validates: Requirements 4.4**
  - [ ]* 6.6 Write property test for Breathing Start-Stop Round Trip
    - **Property 4: Breathing Start-Stop Round Trip**
    - **Validates: Requirements 4.5**

- [x] 7. Daily Wellness Tips Generator
  - [x] 7.1 Define `WELLNESS_TIPS` array (10+ unique strings) and `let lastTipIndex = -1` in `app.js`; implement `generateTip()` that picks a random index ≠ `lastTipIndex`, updates `#tip-display` with a 300ms CSS fade transition, and returns the tip string
    - _Requirements: 5.1, 5.2, 5.3, 5.4_
  - [x] 7.2 Add tip generator HTML (`#tip-generator`, `#tip-display`, `#tip-btn`) to `<section id="tips">`; wire `#tip-btn` click to `generateTip()`
    - _Requirements: 5.1, 5.2_
  - [ ]* 7.3 Write property test for Wellness Tips Pool Integrity and No-Repeat
    - **Property 5: Wellness Tips Pool Integrity and No-Repeat**
    - **Validates: Requirements 5.1, 5.2, 5.3**

- [ ] 8. Checkpoint — core sections complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Emergency Safety — Live Location Sharing
  - [x] 9.1 Add location sharing HTML (`#share-location-btn`, `#location-result`, `#location-link`, `#copy-link-btn`, `#copy-confirm`, `#location-error`) to `<section id="emergency">`
    - _Requirements: 6.1_
  - [x] 9.2 Implement `buildLocationLink(lat, lng)` returning `https://www.google.com/maps?q=${lat},${lng}`; implement `requestLocation()`, `onLocationSuccess(pos)`, `onLocationError(err)` with the three descriptive error messages (PERMISSION_DENIED, POSITION_UNAVAILABLE, TIMEOUT); wire `#share-location-btn`
    - _Requirements: 6.2, 6.3, 6.4, 6.6_
  - [x] 9.3 Implement `copyToClipboard(text)` with `navigator.clipboard` primary path and `execCommand('copy')` fallback; wire `#copy-link-btn` to show `#copy-confirm` within 500ms
    - _Requirements: 6.5_
  - [ ]* 9.4 Write property test for Location URL Format Correctness
    - **Property 6: Location URL Format Correctness**
    - **Validates: Requirements 6.3**
  - [ ]* 9.5 Write property test for Location Success Renders Anchor and Copy Button
    - **Property 7: Location Success Renders Anchor and Copy Button**
    - **Validates: Requirements 6.4**
  - [ ]* 9.6 Write property test for Geolocation Error Shows Descriptive Message
    - **Property 8: Geolocation Error Shows Descriptive Message**
    - **Validates: Requirements 6.6**

- [x] 10. Emergency Safety — Emergency Contact Manager
  - [x] 10.1 Add contact manager HTML (`#contact-form`, `#contact-name`, `#contact-value`, `#contact-error`, `#contact-list`) to `<section id="emergency">`
    - _Requirements: 7.1_
  - [x] 10.2 Implement `safeGetItem` / `safeSetItem` localStorage wrappers; implement `loadContacts()`, `saveContact(name, value)` (with validation), `deleteContact(index)`, `renderContactList(contacts)`; call `loadContacts()` on `DOMContentLoaded`
    - _Requirements: 7.2, 7.3, 7.4, 7.5, 7.6, 7.7_
  - [ ]* 10.3 Write property test for Valid Contact Saved and Rendered
    - **Property 9: Valid Contact Saved and Rendered**
    - **Validates: Requirements 7.3, 7.5**
  - [ ]* 10.4 Write property test for Invalid Contact Rejected with Error
    - **Property 10: Invalid Contact Rejected with Error**
    - **Validates: Requirements 7.4**
  - [ ]* 10.5 Write property test for Contact Deletion Removes from List and Storage
    - **Property 11: Contact Deletion Removes from List and Storage**
    - **Validates: Requirements 7.6**
  - [ ]* 10.6 Write property test for Contact Persistence Round Trip
    - **Property 12: Contact Persistence Round Trip**
    - **Validates: Requirements 7.7**

- [x] 11. Emergency Safety — SOS Button with Call and SMS Modal
  - [x] 11.1 Add SOS HTML (`#sos-btn` with `aria-label`, `#sos-alert-banner`, `#sos-modal` with inner structure: header, location line, countdown, `#sos-contact-actions`, footer with send-all and cancel buttons); style `#sos-btn` with red background, `@keyframes pulse`, ensure always visible
    - _Requirements: 8.1, 8.10_
  - [x] 11.2 Implement `triggerSOS()`, `openSOSModal(locationLink, contacts)`, `buildSOSMessage(locationLink)`, `buildSmsUri(phone, msg)`, `buildCallUri(phone)`, `renderSOSContactActions(contacts, msg)`, `startSOSCountdown(contacts, msg)`, `sendSOSToAll(contacts, msg)`, `closeSOSModal()`; wire SOS button, modal close buttons, backdrop click, and "Send to All Now" button
    - _Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.11_
  - [ ]* 11.3 Write property test for SOS Modal Opens on Valid Contacts
    - **Property 22: SOS Modal Opens on Valid Contacts**
    - **Validates: Requirements 8.3**
  - [ ]* 11.4 Write property test for SOS SMS URI Format Correctness
    - **Property 23: SOS SMS URI Format Correctness**
    - **Validates: Requirements 8.5**
  - [ ]* 11.5 Write property test for SOS Call URI Format Correctness
    - **Property 24: SOS Call URI Format Correctness**
    - **Validates: Requirements 8.5**
  - [ ]* 11.6 Write unit test for SOS with No Contacts Shows Warning
    - **Property (edge case): SOS with No Contacts Shows Warning**
    - **Validates: Requirements 8.8**
  - [ ]* 11.7 Write unit test for SOS Geolocation Failure Still Opens Modal
    - **Property (edge case): SOS Geolocation Failure Graceful Degradation**
    - **Validates: Requirements 8.9**

- [x] 11a. Live Location Map section
  - [x] 11a.1 Add `<section id="map">` with `.map-wrapper.glass-card` containing `#map-iframe` (default India overview embed), `#show-my-location-btn`, `#map-status`, `#map-coords`, `#map-coords-text`, `#map-open-link`
    - _Requirements: 8a.1, 8a.2, 8a.7_
  - [x] 11a.2 Implement `updateMapEmbed(lat, lng)` setting iframe src to `maps.google.com/maps?q={lat},{lng}&z=15&output=embed`, updating coords and open link; implement `onMapLocationError(err)` with descriptive messages; wire `#show-my-location-btn`
    - _Requirements: 8a.3, 8a.4, 8a.5, 8a.6_
  - [ ]* 11a.3 Write property test for Location Map Embed URL Format
    - **Property 25: Location Map Embed URL Format**
    - **Validates: Requirements 8a.3**

- [x] 11b. Indian Emergency Numbers Directory section
  - [x] 11b.1 Add `<section id="emergency-numbers">` with 8 `.emergency-number-card.glass-card` anchor elements using `tel:` URIs for: 112, 1091, 181, 100, 101, 102, 1098, 9152987821; each card has `.en-icon`, `.en-body` (`.en-name`, `.en-desc`, `.en-number`), `.en-call-badge`; add India disclaimer note
    - _Requirements: 8b.1, 8b.2, 8b.3, 8b.4, 8b.6_
  - [x] 11b.2 Style `.emergency-number-card:hover` with `translateY(-4px)` and red-tinted shadow; style `.en-call-badge` with teal border; add mobile responsive wrap
    - _Requirements: 8b.5_
  - [ ]* 11b.3 Write property test for Emergency Number Card Tap-to-Call
    - **Property 26: Emergency Number Card Tap-to-Call**
    - **Validates: Requirements 8b.3**

- [ ] 12. Checkpoint — emergency features complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 13. AI Chatbot
  - [x] 13.1 Add chatbot HTML (`#chat-window`, `#typing-indicator` with three `<span>`, `#chat-form`, `#chat-input`) to `<section id="chatbot">`; style user bubbles right-aligned and bot bubbles left-aligned; animate `#typing-indicator` dots
    - _Requirements: 9.1, 9.6_
  - [x] 13.2 Define `RESPONSES` map (23 keyword→response pairs as per design) and `FALLBACK_RESPONSE` constant; implement `getBotResponse(text)` with case-insensitive first-match loop; implement `appendBubble(text, sender)`, `showTypingIndicator()`, `hideTypingIndicator()`, `sendMessage(text)` (800–1500ms delay before bot reply); auto-scroll chat window on new message; reject empty/whitespace input
    - _Requirements: 9.2, 9.3, 9.4, 9.5, 9.6, 9.7_
  - [x] 13.3 Wire `#chat-form` submit and Enter key on `#chat-input` to `sendMessage()`; set up `IntersectionObserver` on `#chatbot` (threshold 0.3) to fire welcome message once
    - _Requirements: 9.8, 9.9_
  - [ ]* 13.4 Write property test for Chatbot Keyword Matching is Case-Insensitive
    - **Property 16: Chatbot Keyword Matching is Case-Insensitive**
    - **Validates: Requirements 9.3, 9.4**
  - [ ]* 13.5 Write property test for Chatbot Fallback for Unmatched Input
    - **Property 17: Chatbot Fallback for Unmatched Input**
    - **Validates: Requirements 9.5**
  - [ ]* 13.6 Write property test for Chat Bubble Alignment by Sender
    - **Property 18: Chat Bubble Alignment by Sender**
    - **Validates: Requirements 9.6**

- [x] 14. Self-Defense Tips section
  - [x] 14.1 Add `<section id="selfdefense">` with 5+ tip elements, each containing a title and a one-to-two sentence description; apply consistent palette and card styling
    - _Requirements: 10.1, 10.2, 10.3_
  - [ ]* 14.2 Write property test for Self-Defense Tip Completeness
    - **Property 19: Self-Defense Tip Completeness**
    - **Validates: Requirements 10.2**

- [x] 15. Resource Links section
  - [x] 15.1 Add `<section id="resources">` with 5+ resource entries, each containing a name, description, and either an `<a target="_blank">` or a visible phone number; include at least one national emergency helpline number
    - _Requirements: 11.1, 11.2, 11.3, 11.4_
  - [ ]* 15.2 Write property test for Resource Entry Completeness
    - **Property 20: Resource Entry Completeness**
    - **Validates: Requirements 11.2**
  - [ ]* 15.3 Write property test for External Resource Links Open in New Tab
    - **Property 21: External Resource Links Open in New Tab**
    - **Validates: Requirements 11.3**

- [x] 16. Contact/Help section and footer
  - Add `<section id="contact">` as the last section before `<footer>`; include at least one support contact method (email or helpline reference); add `<footer>` with copyright line
  - _Requirements: 12.1, 12.2, 12.3_

- [ ] 17. Checkpoint — all sections complete
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 18. Test runner and unit tests
  - [ ] 18.1 Set up `tests/test-runner.html`: load fast-check via CDN (`https://cdn.jsdelivr.net/npm/fast-check/lib/bundle/fast-check.min.js`), load `../app.js`, load `unit.test.js` and `property.test.js`; display pass/fail results in the page
    - _Requirements: 13.4, 13.5_
  - [ ] 18.2 Write unit tests in `unit.test.js` covering: hero section is first `<section>` in DOM; hero tagline word count ≤ 15; `RESPONSES` has ≥ 20 keys; `WELLNESS_TIPS` has ≥ 10 entries; resources section has ≥ 5 entries with at least one phone number pattern; contact/help section appears before `<footer>`; Enter key in chat input submits message; chatbot welcome fires once on IntersectionObserver trigger
    - _Requirements: 2.2, 9.2, 5.1, 11.1, 11.4, 12.1, 9.8, 9.9_

- [ ] 19. Property-based tests
  - [ ] 19.1 Write all 21 property-based tests in `property.test.js` using fast-check, one per correctness property; each test must include the comment tag `// Feature: women-safety-wellness-app, Property N: <property_text>` and run with `{ numRuns: 100 }`
    - Properties 1–21 as specified in the design document
    - _Requirements: 3.2, 4.3, 4.4, 4.5, 5.1–5.3, 6.3, 6.4, 6.6, 7.3–7.7, 8.3, 8.5, 8.6, 9.3–9.6, 10.2, 11.2, 11.3_

- [x] 20. Final polish
  - [x] 20.1 Verify SOS button is never obscured on any screen size (320px–1920px); add `position: sticky` or `z-index` rules if needed
    - _Requirements: 8.7_
  - [x] 20.2 Audit all buttons for glow effect on hover; audit all cards for lift animation on hover; fix any missing transitions
    - _Requirements: 1.7, 1.8_
  - [x] 20.3 Test responsive breakpoints at 600px and 1024px: cards collapse to single column below 600px, navbar hamburger appears below 600px, layout is comfortable at 1024px
    - _Requirements: 1.5, 3.4_
  - [x] 20.4 Add inline comments to `app.js` for each major function/logic block using the comment banner format from the design (`// ── SECTION NAME ──`)
    - _Requirements: 13.3_

- [ ] 21. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Property tests validate universal correctness; unit tests validate specific examples and edge cases
- Open `tests/test-runner.html` directly in the browser to run all tests — no build step needed
