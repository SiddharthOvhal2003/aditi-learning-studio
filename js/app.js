
/* =========================================
   ADITI LEARNING STUDIO
   Mobile Navigation & Registration Form
   ========================================= */


/* =========================================
   1. MOBILE NAVIGATION
   ========================================= */

const menuToggle = document.querySelector(".site-header__menu-toggle");
const siteNavigation = document.querySelector("#site-navigation");

const navigationLinks = document.querySelectorAll(
    ".site-header__nav-link"
);

function openMenu() {
    if (!menuToggle || !siteNavigation) return;

    siteNavigation.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
}

function closeMenu(returnFocus = false) {
    if (!menuToggle || !siteNavigation) return;

    siteNavigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");

    if (returnFocus) {
        menuToggle.focus();
    }
}

if (menuToggle && siteNavigation) {
    // Toggle menu when the button is clicked.
    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close the menu when a navigation link is selected.
    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeMenu();
        });
    });

    // Close the menu with Escape and return focus to the button.
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu(true);
        }
    });

    // Close the mobile menu when resizing to desktop.
    window.addEventListener("resize", () => {
        if (window.innerWidth > 767) {
            closeMenu();
        }
    });
}


/* =========================================
   2. REGISTRATION FORM ELEMENTS
   ========================================= */

const registrationForm = document.querySelector(
    "#registration-form"
);

const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const programInput = document.querySelector("#program");
const consentInput = document.querySelector("#consent");

const registrationStatus = document.querySelector(
    "#registration-status"
);


/* =========================================
   3. VALIDATION CONFIGURATION
   ========================================= */

const allowedPrograms = [
    "Digital foundations",
    "Career communication",
    "Spreadsheet essentials"
];


/* =========================================
   4. ERROR HANDLING
   ========================================= */

function showError(input, message) {
    const errorElement = document.querySelector(
        `#${input.id}-error`
    );

    if (!errorElement) return;

    errorElement.textContent = message;

    input.setAttribute("aria-invalid", "true");

    input.setAttribute(
        "aria-describedby",
        errorElement.id
    );
}

function clearError(input) {
    const errorElement = document.querySelector(
        `#${input.id}-error`
    );

    if (!errorElement) return;

    errorElement.textContent = "";

    input.removeAttribute("aria-invalid");

    input.removeAttribute("aria-describedby");
}


/* =========================================
   5. INDIVIDUAL FIELD VALIDATION
   ========================================= */

function validateName() {
    const name = fullNameInput.value.trim();

    if (!name) {
        showError(
            fullNameInput,
            "Please enter your full name."
        );

        return false;
    }

    if (name.length < 2) {
        showError(
            fullNameInput,
            "Name must contain at least 2 characters."
        );

        return false;
    }

    if (name.length > 80) {
        showError(
            fullNameInput,
            "Name cannot exceed 80 characters."
        );

        return false;
    }

    clearError(fullNameInput);

    return true;
}


function validateEmail() {
    const email = emailInput.value.trim();

    if (!email) {
        showError(
            emailInput,
            "Please enter your email address."
        );

        return false;
    }

    if (!emailInput.validity.valid) {
        showError(
            emailInput,
            "Please enter a valid email address."
        );

        return false;
    }

    clearError(emailInput);

    return true;
}


function validateProgram() {
    const selectedProgram = programInput.value;

    if (!allowedPrograms.includes(selectedProgram)) {
        showError(
            programInput,
            "Please select a program."
        );

        return false;
    }

    clearError(programInput);

    return true;
}


function validateConsent() {
    if (!consentInput.checked) {
        showError(
            consentInput,
            "Please confirm that you understand this is a local preview."
        );

        return false;
    }

    clearError(consentInput);

    return true;
}


/* =========================================
   6. COMPLETE FORM VALIDATION
   ========================================= */

function validateForm() {
    const validationResults = [
        validateName(),
        validateEmail(),
        validateProgram(),
        validateConsent()
    ];

    const firstInvalidField = [
        fullNameInput,
        emailInput,
        programInput,
        consentInput
    ].find((input) => {
        return input.getAttribute("aria-invalid") === "true";
    });

    if (firstInvalidField) {
        firstInvalidField.focus();
    }

    return validationResults.every(Boolean);
}


/* =========================================
   7. CLEAR ERRORS WHILE USER TYPES
   ========================================= */

if (fullNameInput) {
    fullNameInput.addEventListener("input", () => {
        validateName();
    });
}

if (emailInput) {
    emailInput.addEventListener("input", () => {
        validateEmail();
    });
}

if (programInput) {
    programInput.addEventListener("change", () => {
        validateProgram();
    });
}

if (consentInput) {
    consentInput.addEventListener("change", () => {
        validateConsent();
    });
}


/* =========================================
   8. FORM SUBMISSION
   ========================================= */

if (registrationForm) {
    registrationForm.addEventListener("submit", (event) => {
        // Prevent browser navigation and network submission.
        event.preventDefault();

        // Remove any previous confirmation.
        registrationStatus.textContent = "";

        // Validate all fields.
        const isValid = validateForm();

        if (!isValid) {
            return;
        }

        // Use the selected program in the confirmation.
        const selectedProgram = programInput.value;

        // Display local confirmation only.
        registrationStatus.textContent =
            `Thank you! Your interest has been registered for ${selectedProgram}.`;

        // No data is sent or stored.
    });
}
