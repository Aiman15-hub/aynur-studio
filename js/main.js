
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. NAVIGATION: HIGHLIGHT CURRENT PAGE
    // ==========================================

    let currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    document.querySelectorAll("header nav a").forEach(link => {

        const linkURL = new URL(link.href, window.location.href);

        let linkPage = linkURL.pathname
            .split("/")
            .pop()
            .toLowerCase();

        if (linkPage === "") {
            linkPage = "index.html";
        }

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

    });


    // ==========================================
    // 2. CONTACT FORM
    // ==========================================

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            let status = contactForm.querySelector(".form-status");

            if (!status) {
                status = document.createElement("p");
                status.className = "form-status";
                status.setAttribute("role", "status");
                status.setAttribute("aria-live", "polite");
                contactForm.appendChild(status);
            }

            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
            status.textContent = "";

            try {

                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (response.ok) {

                    window.location.href = new URL(
                        "thank-you.html",
                        window.location.href
                    ).href;

                } else {

                    status.textContent =
                        "Your message could not be submitted. Please try again.";

                    submitButton.disabled = false;
                    submitButton.textContent = "Send Enquiry";

                }

            } catch (error) {

                status.textContent =
                    "Something went wrong. Please check your internet connection and try again.";

                submitButton.disabled = false;
                submitButton.textContent = "Send Enquiry";

            }

        });

    }


    // ==========================================
    // 3. GOOGLE ANALYTICS CONSENT DEFAULTS
    // ==========================================

    const measurementID = "G-68SZ0K5EZS";
    const consentStorageKey = "aynurCookieConsent";

    window.dataLayer = window.dataLayer || [];

    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };

    // Keep all optional Google storage denied by default.
    window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
    });


    // Load Analytics only after analytics consent.
    function loadGoogleAnalytics() {

        if (document.getElementById("aynur-google-analytics")) {
            return;
        }

        const script = document.createElement("script");

        script.id = "aynur-google-analytics";
        script.async = true;
        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" + measurementID;

        document.head.appendChild(script);

        window.gtag("js", new Date());
        window.gtag("config", measurementID);

    }


    // ==========================================
    // 4. CLEAR GOOGLE ANALYTICS COOKIES
    // ==========================================

    function clearAnalyticsCookies() {

        const cookies = document.cookie.split(";");

        cookies.forEach(cookie => {

            const cookieName = cookie
                .split("=")[0]
                .trim();

            if (
                cookieName === "_ga" ||
                cookieName.startsWith("_ga_") ||
                cookieName === "_gid" ||
                cookieName === "_gat"
            ) {

                document.cookie =
                    cookieName +
                    "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax";

            }

        });

    }


    // ==========================================
    // 5. APPLY CONSENT
    // ==========================================

    function applyConsent(analyticsAllowed) {

        window.gtag("consent", "update", {
            analytics_storage: analyticsAllowed ? "granted" : "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        if (analyticsAllowed) {

            loadGoogleAnalytics();

        } else {

            // Remove existing first-party Analytics cookies.
            clearAnalyticsCookies();

        }

    }


    // ==========================================
    // 6. SAVE COOKIE PREFERENCES
    // ==========================================

    function saveConsent(analyticsAllowed) {

        const consent = {
            necessary: true,
            analytics: analyticsAllowed,
            updated: new Date().toISOString()
        };

        try {

            localStorage.setItem(
                consentStorageKey,
                JSON.stringify(consent)
            );

        } catch (error) {

            console.warn(
                "Cookie preference could not be saved.",
                error
            );

        }

        applyConsent(analyticsAllowed);

        banner.hidden = true;
        preferences.hidden = true;
        settingsButton.hidden = false;

    }


    // ==========================================
    // 7. COOKIE BANNER STYLING
    // ==========================================

    const cookieStyles = document.createElement("style");

    cookieStyles.textContent = `

        #aynur-cookie-banner,
        #aynur-cookie-preferences,
        #aynur-cookie-settings {
            font-family: Montserrat, sans-serif;
        }

        #aynur-cookie-banner {
            position: fixed;
            bottom: 20px;
            left: 20px;
            right: 20px;
            z-index: 99999;
            max-width: 900px;
            margin: auto;
            padding: 25px;
            background: #0A0A0A;
            color: #F5F1E8;
            border: 1px solid #C8AD7F;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,.4);
        }

        #aynur-cookie-banner[hidden],
        #aynur-cookie-preferences[hidden],
        #aynur-cookie-settings[hidden] {
            display: none !important;
        }

        .aynur-cookie-heading {
            color: #C8AD7F;
            font-family: "Playfair Display", serif;
            font-size: 23px;
            margin: 0 0 10px;
        }

        .aynur-cookie-text {
            color: #F5F1E8;
            font-size: 13px;
            line-height: 1.8;
            margin: 0 0 18px;
        }

        .aynur-cookie-text a {
            color: #C8AD7F;
            text-decoration: underline;
        }

        .aynur-cookie-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .aynur-cookie-actions button {
            padding: 11px 17px;
            border: 1px solid #C8AD7F;
            border-radius: 5px;
            font-family: Montserrat, sans-serif;
            font-size: 12px;
            cursor: pointer;
            transition: .2s ease;
        }

        .aynur-cookie-primary {
            background: #C8AD7F;
            color: #0A0A0A;
        }

        .aynur-cookie-secondary {
            background: transparent;
            color: #F5F1E8;
        }

        .aynur-cookie-actions button:hover {
            opacity: .8;
        }

        #aynur-cookie-preferences {
            position: fixed;
            inset: 0;
            z-index: 100000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0,0,0,.75);
        }

        .aynur-cookie-dialog {
            width: 100%;
            max-width: 480px;
            padding: 28px;
            background: #0A0A0A;
            color: #F5F1E8;
            border: 1px solid #C8AD7F;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,.5);
        }

        .aynur-cookie-option {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            padding: 16px 0;
            border-top: 1px solid #343434;
            font-size: 13px;
        }

        .aynur-cookie-option input {
            width: 18px;
            height: 18px;
            accent-color: #C8AD7F;
            cursor: pointer;
        }

        .aynur-cookie-required {
            color: #C8AD7F;
            font-size: 11px;
        }

        #aynur-cookie-settings {
            position: fixed;
            bottom: 12px;
            left: 12px;
            z-index: 99998;
            padding: 9px 13px;
            background: #0A0A0A;
            color: #C8AD7F;
            border: 1px solid #C8AD7F;
            border-radius: 5px;
            font-size: 11px;
            cursor: pointer;
        }

        @media (max-width: 600px) {

            #aynur-cookie-banner {
                bottom: 10px;
                left: 10px;
                right: 10px;
                padding: 19px;
            }

            .aynur-cookie-actions {
                flex-direction: column;
            }

            .aynur-cookie-actions button {
                width: 100%;
            }

        }

    `;

    document.head.appendChild(cookieStyles);


    // ==========================================
    // 8. CREATE COOKIE BANNER
    // ==========================================

    const banner = document.createElement("section");

    banner.id = "aynur-cookie-banner";
    banner.setAttribute("aria-label", "Cookie consent");

    banner.innerHTML = `

        <h2 class="aynur-cookie-heading">
            Your Privacy Matters
        </h2>

        <p class="aynur-cookie-text">

            AYNUR Studio uses essential website storage to make this
            website work. With your permission, we also use Google
            Analytics to understand website traffic and improve your
            experience. You can accept or reject analytics cookies.

            Read our
            <a href="/pages/cookies.html">
                Cookie Policy
            </a>
            and
            <a href="/pages/privacy.html">
                Privacy Policy
            </a>.

        </p>

        <div class="aynur-cookie-actions">

            <button type="button"
                class="aynur-cookie-primary"
                id="aynur-accept-cookies">
                Accept All
            </button>

            <button type="button"
                class="aynur-cookie-secondary"
                id="aynur-reject-cookies">
                Reject Non-Essential
            </button>

            <button type="button"
                class="aynur-cookie-secondary"
                id="aynur-open-preferences">
                Cookie Preferences
            </button>

        </div>

    `;

    document.body.appendChild(banner);


    // ==========================================
    // 9. CREATE PREFERENCES WINDOW
    // ==========================================

    const preferences = document.createElement("div");

    preferences.id = "aynur-cookie-preferences";
    preferences.hidden = true;

    preferences.innerHTML = `

        <div class="aynur-cookie-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="aynur-preferences-heading">

            <h2 class="aynur-cookie-heading"
                id="aynur-preferences-heading">
                Cookie Preferences
            </h2>

            <p class="aynur-cookie-text">
                Choose which optional cookies you allow.
                You can change your choice whenever you wish.
            </p>

            <div class="aynur-cookie-option">

                <div>
                    <strong>Essential Storage</strong>

                    <div class="aynur-cookie-required">
                        Always active
                    </div>
                </div>

                <input type="checkbox"
                    checked
                    disabled
                    aria-label="Essential storage always active">

            </div>

            <div class="aynur-cookie-option">

                <div>
                    <strong>Analytics Cookies</strong>

                    <div class="aynur-cookie-required">
                        Helps us understand website traffic
                    </div>
                </div>

                <input type="checkbox"
                    id="aynur-analytics-choice"
                    aria-label="Allow analytics cookies">

            </div>

            <div class="aynur-cookie-actions">

                <button type="button"
                    class="aynur-cookie-primary"
                    id="aynur-save-preferences">
                    Save My Choices
                </button>

                <button type="button"
                    class="aynur-cookie-secondary"
                    id="aynur-close-preferences">
                    Cancel
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(preferences);


    // ==========================================
    // 10. COOKIE SETTINGS BUTTON
    // ==========================================

    const settingsButton = document.createElement("button");

    settingsButton.id = "aynur-cookie-settings";
    settingsButton.type = "button";
    settingsButton.textContent = "Cookie Settings";
    settingsButton.hidden = true;

    document.body.appendChild(settingsButton);


    // ==========================================
    // 11. COOKIE BUTTON ACTIONS
    // ==========================================

    const analyticsChoice = document.getElementById(
        "aynur-analytics-choice"
    );

    function openPreferences() {

        let currentConsent = null;

        try {

            currentConsent = JSON.parse(
                localStorage.getItem(consentStorageKey)
            );

        } catch (error) {

            currentConsent = null;

        }

        analyticsChoice.checked =
            currentConsent?.analytics === true;

        preferences.hidden = false;
        analyticsChoice.focus();

    }


    document.getElementById("aynur-accept-cookies")
        .addEventListener("click", () => {

            saveConsent(true);

        });


    document.getElementById("aynur-reject-cookies")
        .addEventListener("click", () => {

            saveConsent(false);

        });


    document.getElementById("aynur-open-preferences")
        .addEventListener("click", openPreferences);


    settingsButton.addEventListener("click", openPreferences);


    document.getElementById("aynur-save-preferences")
        .addEventListener("click", () => {

            saveConsent(analyticsChoice.checked);

        });


    document.getElementById("aynur-close-preferences")
        .addEventListener("click", () => {

            preferences.hidden = true;

        });


    // ==========================================
    // 12. RESTORE PREVIOUS COOKIE CHOICE
    // ==========================================

    let savedConsent = null;

    try {

        savedConsent = JSON.parse(
            localStorage.getItem(consentStorageKey)
        );

    } catch (error) {

        savedConsent = null;

    }


    if (
        savedConsent &&
        typeof savedConsent.analytics === "boolean"
    ) {

        banner.hidden = true;
        settingsButton.hidden = false;

        applyConsent(savedConsent.analytics);

    } else {

        // No saved choice: show banner and keep Analytics disabled.
        banner.hidden = false;
        settingsButton.hidden = true;

    }

});
