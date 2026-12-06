# Aditi Learning Studio – Testing Report

## 1. Project Information

- **Project Name:** Aditi Learning Studio – Responsive Learning Studio Landing Page
- **Testing Date:** 6 December 2026
- **Browsers:** Google Chrome, Brave Browser, Microsoft Edge
- **Testing Type:** Functional, Responsive, Form Validation, Navigation, Basic Accessibility and Deployment Testing
- **Live Website:** https://aditi-learning-studio.netlify.app/

---

## 2. Responsive Design Testing

The website was checked at the following viewport widths.

| Viewport Width | Expected Result | Actual Result | Status |
|---|---|---|---|
| 375px | Mobile layout without horizontal scrolling | Layout displayed correctly | PASS |
| 768px | Tablet layout without overflow | Layout displayed correctly | PASS |
| 1024px | Intermediate desktop layout | Layout displayed correctly | PASS |
| 1440px | Desktop layout without overflow | Layout displayed correctly | PASS |

---

## 3. Functional Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Mobile menu opens | Navigation links become visible | Worked correctly | PASS |
| Mobile menu closes | Menu closes when toggled | Worked correctly | PASS |
| Navigation link selection | Menu closes after selecting a navigation link | Worked correctly | PASS |
| Keyboard menu controls | Enter/Space activate the menu button; Escape closes the menu and restores focus | Worked correctly | PASS |
| Empty form submission | Required-field errors appear | All required-field errors appeared | PASS |
| Invalid email | Invalid email is rejected | Validation error appeared | PASS |
| Short name | Names shorter than 2 characters are rejected | Validation error appeared | PASS |
| Missing program | Program selection is required | Validation error appeared | PASS |
| Missing consent | Consent confirmation is required | Validation error appeared | PASS |
| Valid registration | Local confirmation message appears | Confirmation appeared correctly | PASS |
| Network transmission | No registration data is transmitted | No new Fetch/XHR request appeared | PASS |
| Navigation links | Links navigate to the correct sections | Worked correctly | PASS |

---

## 4. Browser and Console Testing

| Browser | Testing Result | Status |
|---|---|---|
| Google Chrome | Functional and responsive testing completed | PASS |
| Brave Browser | Website rendering checked; appearance was consistent | PASS |
| Microsoft Edge | Website rendering checked; appearance was consistent | PASS |
| Firefox | Not tested | NOT TESTED |

### Console Testing

- Google Chrome developer console checked after refreshing the website.
- No JavaScript errors were reported.

### Asset Testing

- Logo displayed correctly.
- Learning illustration displayed correctly.

---

## 5. Accessibility Checks

- Semantic HTML structure used.
- Form fields have associated labels.
- Validation errors are displayed beside their respective fields.
- Mobile menu uses the `aria-expanded` attribute.
- Registration confirmation uses an accessible status region.
- Keyboard controls for the mobile menu tested.
- Escape key closes the mobile menu and restores focus to the menu button.

---

## 6. Asset and File Testing

- Supplied local logo included.
- Supplied learning illustration included.
- Readable CSS source file maintained.
- Readable JavaScript source file maintained.
- Minified CSS generated successfully.
- Minified JavaScript generated successfully.
- HTML configured to load minified CSS and JavaScript.
- Local assets loaded correctly in the browser.

---

## 7. Live Deployment Testing

**Deployment Platform:** Netlify

**Live URL:** https://aditi-learning-studio.netlify.app/

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Live homepage | Website loads successfully | Loaded correctly | PASS |
| Logo and illustration | Both assets display correctly | Displayed correctly | PASS |
| Mobile navigation | Menu opens and closes correctly | Worked correctly | PASS |
| Valid registration | Confirmation message appears | Confirmation appeared correctly | PASS |

---

## 8. Limitations

- Registration is a local frontend preview only.
- No backend or database is connected.
- Registration information is not transmitted or stored.
- Firefox testing was not performed.
- Brave and Microsoft Edge were checked for visual rendering consistency; full functional testing in these browsers was not performed.

---

## 9. Final Result

The Aditi Learning Studio landing page was developed and deployed successfully.

The responsive layouts, mobile navigation, registration form validation, local confirmation, and navigation links worked as expected during the reported tests.

The website was checked in Google Chrome, Brave Browser, and Microsoft Edge.

The CSS and JavaScript minified files were generated successfully and configured in the deployed HTML.

The live Netlify website was opened and checked. The homepage, supplied assets, mobile navigation, and registration confirmation worked correctly.

**Project Status: Completed and Deployed.**