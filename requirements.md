# Requirements Document

## Introduction

A modern, single-page web application focused on women's safety and wellness. The application enhances physical health, mental wellness, and overall quality of life through interactive UI elements, emergency safety tools, an AI chatbot, and wellness utilities — all delivered as a fully frontend-only solution using HTML, CSS, and JavaScript.

## Glossary

- **App**: The Women Safety and Wellness single-page web application
- **SOS_Button**: The emergency button that triggers location sharing, native phone calls, and SMS alerts
- **SOS_Modal**: The full-screen overlay shown on SOS activation with per-contact call/SMS actions and a countdown
- **SOS_Message**: The pre-composed emergency SMS body containing the user's name, distress message, and Location_Link
- **Chatbot**: The predefined, frontend-only AI chatbot interface
- **Geolocation_API**: The browser's native JavaScript Geolocation API
- **Emergency_Contact**: A phone number provided by the user for SOS calls and SMS alerts
- **Location_Link**: A Google Maps URL generated from the user's current latitude and longitude
- **Live_Map**: An embedded Google Maps iframe that updates to display the user's current position
- **Emergency_Number**: A pre-listed Indian national helpline entry with a tap-to-call `tel:` link
- **Wellness_Tip**: A randomly selected health or wellness message displayed to the user
- **Breathing_Exercise**: An animated, timed visual guide for a breathing technique
- **Chat_Bubble**: A styled message container in the chatbot UI representing one message
- **Typing_Indicator**: An animated three-dot element shown while the Chatbot is "composing" a response

---

## Requirements

### Requirement 1: Application Layout and Navigation

**User Story:** As a user, I want a clean, single-page layout with smooth navigation, so that I can access all sections without page reloads.

#### Acceptance Criteria

1. THE App SHALL render all sections on a single HTML page without requiring page navigation.
2. THE App SHALL provide a fixed navigation bar that links to each section via smooth scrolling.
3. WHEN a navigation link is clicked, THE App SHALL scroll smoothly to the corresponding section.
4. THE App SHALL use a color palette of teal, lavender, navy blue, white, and soft gradients — no pink colors.
5. THE App SHALL apply responsive layout rules so that all sections render correctly on screen widths from 320px to 1920px.
6. THE App SHALL use glassmorphism or neumorphism visual styles for cards and panels.
7. WHEN a user hovers over a button, THE App SHALL apply a glow effect to that button.
8. WHEN a user hovers over a card, THE App SHALL apply a lift (translate-Y) animation to that card.

---

### Requirement 2: Hero Section

**User Story:** As a user, I want to see a motivational hero section when I open the app, so that I feel welcomed and understand the app's purpose.

#### Acceptance Criteria

1. THE App SHALL display a hero section as the first visible section on page load.
2. THE Hero section SHALL contain a motivational tagline of no more than 15 words.
3. THE Hero section SHALL contain a call-to-action button that scrolls the user to the Emergency Safety section.
4. WHEN the page loads, THE Hero section SHALL display an entrance animation (fade-in or slide-up) within 1 second.

---

### Requirement 3: Physical Health Tips Section

**User Story:** As a user, I want to browse physical health tips displayed as cards, so that I can learn actionable wellness advice.

#### Acceptance Criteria

1. THE App SHALL display a Physical Health Tips section containing at least 6 tip cards.
2. EACH tip card SHALL display a title, a short description, and an icon or emoji.
3. WHEN a user hovers over a tip card, THE App SHALL animate the card with a lift effect and a subtle shadow increase.
4. THE Physical Health Tips section SHALL be fully responsive, displaying cards in a multi-column grid on desktop and a single column on mobile screens narrower than 600px.

---

### Requirement 4: Mental Wellness Support Section

**User Story:** As a user, I want interactive calming UI elements in the mental wellness section, so that I can engage with stress-relief tools directly in the app.

#### Acceptance Criteria

1. THE App SHALL display a Mental Wellness Support section with at least 3 calming UI elements or tips.
2. THE App SHALL include a Breathing Exercise component within the Mental Wellness section.
3. WHEN a user activates the Breathing Exercise, THE App SHALL display an animated visual guide cycling through inhale (4 seconds), hold (4 seconds), and exhale (4 seconds) phases.
4. WHILE the Breathing Exercise is active, THE App SHALL display the current phase label ("Inhale", "Hold", "Exhale") and a countdown timer.
5. WHEN a user clicks the stop control on the Breathing Exercise, THE App SHALL halt the animation and reset to the initial state.

---

### Requirement 5: Daily Wellness Tips Generator

**User Story:** As a user, I want a daily wellness tip generated randomly, so that I receive fresh motivation each time I interact with the app.

#### Acceptance Criteria

1. THE App SHALL include a Wellness Tip generator component that holds a pool of at least 10 unique tips.
2. WHEN a user clicks the "Generate Tip" button, THE App SHALL display a randomly selected Wellness_Tip from the pool.
3. THE App SHALL ensure that the same Wellness_Tip is not shown twice in a row.
4. WHEN a new tip is displayed, THE App SHALL apply a fade-in transition of 300ms or less.

---

### Requirement 6: Emergency Safety — Live Location Sharing

**User Story:** As a user, I want to share my live location as a Google Maps link, so that trusted contacts can find me in an emergency.

#### Acceptance Criteria

1. THE App SHALL provide a "Share Location" button in the Emergency Safety section.
2. WHEN a user clicks "Share Location", THE App SHALL request location permission via the Geolocation_API.
3. WHEN the Geolocation_API returns a position, THE App SHALL construct a Location_Link in the format `https://www.google.com/maps?q={latitude},{longitude}`.
4. WHEN the Location_Link is generated, THE App SHALL display it as a clickable anchor element and provide a "Copy Link" button.
5. WHEN a user clicks "Copy Link", THE App SHALL copy the Location_Link to the clipboard and display a confirmation message within 500ms.
6. IF the Geolocation_API returns an error or permission is denied, THEN THE App SHALL display a descriptive error message explaining the failure and suggesting the user enable location permissions.

---

### Requirement 7: Emergency Safety — Emergency Contact Management

**User Story:** As a user, I want to save emergency contact phone numbers, so that the SOS system can call and message them instantly.

#### Acceptance Criteria

1. THE App SHALL provide an input field for the user to enter an Emergency_Contact name and a phone number (type="tel").
2. THE App SHALL support storing at least 3 Emergency_Contact entries using browser localStorage.
3. WHEN a user submits a new Emergency_Contact, THE App SHALL validate that the entry contains a non-empty name and a non-empty phone number before saving.
4. IF a user submits an Emergency_Contact with an empty name or empty phone number, THEN THE App SHALL display an inline validation error message.
5. WHEN an Emergency_Contact is saved, THE App SHALL display the contact in a list below the input form.
6. WHEN a user clicks the delete control next to an Emergency_Contact, THE App SHALL remove that contact from the list and from localStorage.
7. WHEN the page loads, THE App SHALL restore all previously saved Emergency_Contact entries from localStorage.

---

### Requirement 8: Emergency Safety — SOS Button with Call and SMS

**User Story:** As a user, I want a prominent SOS button that immediately calls and messages all my emergency contacts with my location, so that I can get real help quickly.

#### Acceptance Criteria

1. THE App SHALL display a visually prominent SOS_Button styled with a red color and a continuous pulse animation.
2. WHEN a user clicks the SOS_Button, THE App SHALL immediately request the user's current location via the Geolocation_API.
3. WHEN the SOS_Button is activated, THE App SHALL open a SOS_Modal displaying the obtained Location_Link and per-contact Call and SMS action buttons for every saved Emergency_Contact.
4. THE SOS_Modal SHALL display a 5-second countdown after which it automatically opens the native SMS app for all contacts with a pre-composed SOS_Message containing the Location_Link.
5. EACH Emergency_Contact row in the SOS_Modal SHALL provide a "Call" button (`tel:` link) that dials the contact directly and an "SMS" button (`sms:` URI) that opens the native SMS app with the SOS_Message pre-filled.
6. THE SOS_Modal SHALL provide a "Send to All Now" button that immediately triggers SMS to all contacts without waiting for the countdown.
7. WHEN the SOS_Button is activated, THE App SHALL apply a flashing red visual alert effect to a dedicated alert banner for at least 3 seconds.
8. IF no Emergency_Contact entries have been saved, THEN THE App SHALL display a warning message prompting the user to add contacts before using SOS, and SHALL NOT open the SOS_Modal.
9. IF the Geolocation_API returns an error during SOS activation, THEN THE App SHALL still open the SOS_Modal with a note that location could not be retrieved, so the user can still call/SMS contacts manually.
10. THE SOS_Button SHALL remain visible and accessible on all screen sizes without being obscured by other elements.
11. THE SOS_Modal SHALL be dismissible via a close button or by clicking the backdrop, which cancels the countdown.

---

### Requirement 8a: Live Location Map

**User Story:** As a user, I want to see my current location on an embedded Google Maps view, so that I can visually confirm my position and share it easily.

#### Acceptance Criteria

1. THE App SHALL display a Live Map section containing an embedded Google Maps iframe.
2. THE Live Map section SHALL include a "Show My Location" button.
3. WHEN a user clicks "Show My Location", THE App SHALL request location permission via the Geolocation_API and update the iframe to center on the user's coordinates at zoom level 15.
4. WHEN the location is obtained, THE App SHALL display the latitude/longitude coordinates and a direct "Open in Google Maps" link below the iframe.
5. WHEN the location is obtained, THE App SHALL show a success status message next to the button.
6. IF the Geolocation_API returns an error, THE App SHALL display a descriptive error status message.
7. THE iframe SHALL default to a general India overview map before the user requests their location.

---

### Requirement 8b: Indian Emergency Numbers Directory

**User Story:** As a user in India, I want a quick-access directory of Indian national emergency helplines, so that I can call for help with a single tap.

#### Acceptance Criteria

1. THE App SHALL display an Emergency Numbers section containing at least 8 Indian national helpline entries.
2. EACH entry SHALL include an icon, a service name, a brief description, and the helpline number.
3. EACH entry SHALL be a tap-to-call anchor element using a `tel:` URI linking to the correct Indian helpline number.
4. THE Emergency Numbers section SHALL include at minimum: 112 (National Emergency), 1091 (Women Helpline), 181 (Domestic Abuse), 100 (Police), 101 (Fire), 102 (Ambulance), 1098 (Childline), and iCall (9152987821).
5. WHEN a user hovers over an entry card, THE App SHALL apply a lift animation and a red-tinted shadow.
6. THE section SHALL display a note clarifying that numbers are for India.

---

### Requirement 9: AI Chatbot

**User Story:** As a user, I want to interact with a chatbot that answers safety and wellness questions, so that I can get guidance and emotional support without a backend.

#### Acceptance Criteria

1. THE App SHALL display a Chatbot section with a chat window, a text input field, and a send button.
2. THE Chatbot SHALL maintain a predefined response map of at least 20 keyword-to-response pairs covering safety, wellness, and emotional support topics.
3. WHEN a user submits a message, THE App SHALL match the message text against the predefined response map using case-insensitive keyword matching.
4. WHEN a match is found, THE Chatbot SHALL display the matched response in a Chat_Bubble after showing a Typing_Indicator for between 800ms and 1500ms.
5. WHEN no keyword match is found, THE Chatbot SHALL display a default supportive fallback message after the Typing_Indicator delay.
6. THE Chatbot SHALL display user messages in right-aligned Chat_Bubbles and bot responses in left-aligned Chat_Bubbles.
7. WHEN a new message is added to the chat window, THE App SHALL automatically scroll the chat window to the latest message.
8. WHEN a user presses the Enter key in the input field, THE App SHALL submit the message without requiring a button click.
9. THE Chatbot SHALL display a welcome message automatically when the Chatbot section first becomes visible in the viewport.

---

### Requirement 10: Self-Defense Tips Section

**User Story:** As a user, I want to read quick self-defense tips, so that I can be better prepared in threatening situations.

#### Acceptance Criteria

1. THE App SHALL display a Self-Defense Tips section containing at least 5 tips.
2. EACH tip SHALL include a short title and a one-to-two sentence description.
3. THE Self-Defense Tips section SHALL be styled consistently with the rest of the App using the defined color palette.

---

### Requirement 11: Resource Links Section

**User Story:** As a user, I want a section with helpline numbers and support group links, so that I can quickly access external help.

#### Acceptance Criteria

1. THE App SHALL display a Resources section containing at least 5 resource entries.
2. EACH resource entry SHALL include a name, a brief description, and a clickable link or phone number.
3. ALL external links in the Resources section SHALL open in a new browser tab.
4. THE Resources section SHALL include at least one national emergency helpline number.

---

### Requirement 12: Contact / Help Section

**User Story:** As a user, I want a contact or help section at the bottom of the page, so that I know how to reach support.

#### Acceptance Criteria

1. THE App SHALL display a Contact/Help section as the last section before the page footer.
2. THE Contact/Help section SHALL include at least one method of reaching support (email address, form, or helpline reference).
3. THE App SHALL display a footer with a brief copyright or attribution line.

---

### Requirement 13: Code Quality and Structure

**User Story:** As a developer, I want clean, well-commented code organized in separate files, so that the codebase is maintainable.

#### Acceptance Criteria

1. THE App SHALL be implemented using only HTML, CSS, and JavaScript with no server-side backend.
2. THE App SHALL organize code into at least separate HTML, CSS, and JavaScript files.
3. THE App SHALL include inline comments in the JavaScript file explaining each major function or logic block.
4. THE App SHALL not depend on any external JavaScript frameworks or libraries that require a build step.
5. WHERE external CDN resources are used (fonts, icons), THE App SHALL reference them via standard `<link>` or `<script>` tags in the HTML file.
