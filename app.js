const $ = (s,root=document)=>root.querySelector(s);
/* =====================================================
   GLOBAL PILGRIM LIVE — MAIN APPLICATION CONTROLLER
   ===================================================== */

const $ = (selector, root = document) =>
    root.querySelector(selector);

const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

const loginView = $("#loginView");
const appView = $("#appView");
const sidebar = $("#sidebar");

const API = {
    login: "/api/auth/login",
    logout: "/api/auth/logout",
    config: "/api/admin/config"
};

const state = {
    authenticated: false,
    loading: false
};

/* =====================================================
   SAFE DOM UTILITIES
   ===================================================== */

function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
}

function toggleHidden(element, hidden) {
    if (element) element.classList.toggle("hidden", hidden);
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

/* =====================================================
   AUTHENTICATION
   ===================================================== */

async function login() {
    const username = $("#username")?.value.trim();
    const password = $("#password")?.value;

    if (!username || !password) {
        setText("#loginError", "Enter your username and password.");
        return;
    }

    if (state.loading) return;

    state.loading = true;

    const loginButton = $("#loginBtn");

    if (loginButton) {
        loginButton.disabled = true;
        loginButton.textContent = "Authenticating...";
    }

    setText("#loginError", "");

    try {
        const response = await fetch(API.login, {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Login not recognised."
            );
        }

        state.authenticated = true;

        toggleHidden(loginView, true);
        toggleHidden(appView, false);

        setText("#loginError", "");

        await loadDashboard();

    } catch (error) {
        setText(
            "#loginError",
            error.message || "Unable to authenticate."
        );

    } finally {
        state.loading = false;

        if (loginButton) {
            loginButton.disabled = false;
            loginButton.textContent = "Login";
        }
    }
}

async function logout() {
    try {
        await fetch(API.logout, {
            method: "POST",
            credentials: "same-origin"
        });
    } catch (error) {
        console.error("Logout request failed:", error);
    }

    state.authenticated = false;

    toggleHidden(appView, true);
    toggleHidden(loginView, false);

    if ($("#password")) {
        $("#password").value = "";
    }

    if (sidebar) sidebar.classList.remove("open");
}

async function loadDashboard() {
    showPage("overview");

    // Refresh authenticated dashboard data here.
    console.log("Global Pilgrim dashboard initialised.");
}

/* =====================================================
   NAVIGATION
   ===================================================== */

function showPage(name) {
    const page = $("#page-" + name);

    if (!page) {
        console.warn("Dashboard page not found:", name);
        return;
    }

    $$(".page").forEach(element => {
        element.classList.toggle(
            "active-page",
            element.id === "page-" + name
        );
    });

    $$(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === name
        );
    });

    const button = $(
        `.nav-item[data-page="${CSS.escape(name)}"]`
    );

    const label = button
        ? button.innerText.trim().replace(/^[^\w]+/, "")
        : name;

    setText("#pageCrumb", label);

    setText(
        "#pageHeading",
        label === "Overview"
            ? "Command overview"
            : label
    );

    if (sidebar) sidebar.classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =====================================================
   CONFIGURATION
   ===================================================== */

async function saveConfiguration() {
    const button = $("#saveConfig");

    if (button) button.disabled = true;

    setText("#saveStatus", "Saving configuration...");

    try {
        const config = {};

        // Add your actual configuration fields here.
        // Never send passwords or private API secrets
        // from untrusted browser-side code.

        const response = await fetch(API.config, {
            method: "PUT",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(config)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Configuration could not be saved."
            );
        }

        setText(
            "#saveStatus",
            "Configuration successfully saved."
        );

    } catch (error) {
        setText(
            "#saveStatus",
            "Save failed: " + error.message
        );

    } finally {
        if (button) button.disabled = false;
    }
}

/* =====================================================
   TERMINAL CONTROLS
   ===================================================== */

function minimiseTerminal() {
    const terminal = $("#terminalGrid");

    if (!terminal) return;

    terminal.classList.toggle("hidden");

    const hidden = terminal.classList.contains("hidden");

    setText(
        "#minTerminal",
        hidden ? "Restore" : "Minimise"
    );
}

async function fullscreenTerminal() {
    const terminal = $("#terminalGrid");

    if (!terminal) return;

    try {
        if (!document.fullscreenElement) {
            await terminal.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        console.error("Fullscreen error:", error);
    }
}

function resetTerminal() {
    const terminal = $("#terminalGrid");

    if (!terminal) return;

    terminal.classList.remove("hidden");

    setText("#minTerminal", "Minimise");
}

/* =====================================================
   INTEGRATION DIRECTORY
   ===================================================== */

const integrations = [
    [
        "Payment providers",
        "Licensed payment processors and settlement partners."
    ],
    [
        "NIBSS",
        "Nigerian interbank payment infrastructure."
    ],
    [
        "International payment rails",
        "International banking and remittance connections."
    ],
    [
        "SMS gateway",
        "OTP and transaction notifications."
    ],
    [
        "Email delivery",
        "Transactional emails and account communications."
    ],
    [
        "KYC / identity",
        "Identity verification and business verification."
    ],
    [
        "Cloud infrastructure",
        "Hosting, databases, backups and server management."
    ],
    [
        "Security / SIEM",
        "Security monitoring and threat detection."
    ],
    [
        "Satellite / radio / TV",
        "Authorised satellite and broadcasting connections."
    ],
    [
        "Market data",
        "Foreign exchange, securities and digital asset data."
    ]
];

function renderIntegrations() {
    const container = $("#integrationList");

    if (!container) return;

    container.replaceChildren();

    integrations.forEach(([name, description]) => {
        const item = createElement(
            "div",
            "integration-item"
        );

        item.append(
            createElement("b", "", name),
            createElement("p", "", description),
            createElement(
                "span",
                "",
                "NOT CONNECTED · CONFIGURATION REQUIRED"
            )
        );

        container.appendChild(item);
    });
}

/* =====================================================
   NETWORK AND PROVIDER DIRECTORY
   ===================================================== */

const providers = [
    ["Starlink", "Satellite internet"],
    ["Eutelsat OneWeb", "Satellite internet"],
    ["Viasat", "Satellite internet"],
    ["HughesNet", "Satellite internet"],
    ["SES", "Satellite internet"],
    ["Intelsat", "Satellite internet"],
    ["Yahsat", "Satellite internet"],
    ["Iridium", "Satellite navigation"],
    ["Globalstar", "Satellite navigation"],
    ["GPS / Galileo / GLONASS / BeiDou", "Satellite navigation"],

    ["MTN Nigeria", "Mobile networks"],
    ["Airtel Nigeria", "Mobile networks"],
    ["Globacom", "Mobile networks"],
    ["T2 Nigeria", "Mobile networks"],

    ["AWS", "Cloud & infrastructure"],
    ["Microsoft Azure", "Cloud & infrastructure"],
    ["Google Cloud", "Cloud & infrastructure"],
    ["Cloudflare", "Cloud & infrastructure"],
    ["Oracle Cloud", "Cloud & infrastructure"],
    ["DigitalOcean", "Cloud & infrastructure"],

    ["Cisco", "Security"],
    ["Fortinet", "Security"],
    ["Palo Alto Networks", "Security"],
    ["CrowdStrike", "Security"],
    ["Sophos", "Security"],

    ["DStv / GOtv", "Broadcast & streaming"],
    ["StarTimes", "Broadcast & streaming"],
    ["YouTube Live", "Broadcast & streaming"],
    ["Vimeo", "Broadcast & streaming"],

    ["SDR receiver", "Radio technology"],
    ["DAB+ / FM / AM", "Radio technology"],

    ["NIGCOMSAT", "Nigerian infrastructure"],
    ["NIBSS", "Nigerian infrastructure"],
    ["NCC / NBC", "Nigerian infrastructure"]
];

function renderProviders() {
    const container = $("#providerGrid");

    if (!container) return;

    const query = ($("#networkSearch")?.value || "")
        .trim()
        .toLowerCase();

    const category = $("#networkCategory")?.value || "all";

    const filtered = providers.filter(provider => {
        const matchesCategory =
            category === "all" || provider[1] === category;

        const matchesSearch =
            (provider[0] + " " + provider[1])
                .toLowerCase()
                .includes(query);

        return matchesCategory && matchesSearch;
    });

    container.replaceChildren();

    if (!filtered.length) {
        container.appendChild(
            createElement(
                "p",
                "muted",
                "No matching providers."
            )
        );

        return;
    }

    filtered.forEach(([name, categoryName]) => {
        const card = createElement(
            "div",
            "provider-card"
        );

        card.append(
            createElement("b", "", name),
            createElement("p", "", categoryName),
            createElement(
                "span",
                "",
                "CATALOGUE ONLY · NOT CONNECTED"
            )
        );

        container.appendChild(card);
    });
}

/* =====================================================
   EVENT LISTENERS
   ===================================================== */

function initialiseApplication() {

    $("#loginBtn")?.addEventListener(
        "click",
        login
    );

    $("#password")?.addEventListener(
        "keydown",
        event => {
            if (event.key === "Enter") login();
        }
    );

    $("#logoutBtn")?.addEventListener(
        "click",
        logout
    );

    $$(".nav-item").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    $$("[data-goto]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.goto);
        });
    });

    $("#menuBtn")?.addEventListener(
        "click",
        () => sidebar?.classList.toggle("open")
    );

    $("#saveConfig")?.addEventListener(
        "click",
        saveConfiguration
    );

    $("#minTerminal")?.addEventListener(
        "click",
        minimiseTerminal
    );

    $("#fullTerminal")?.addEventListener(
        "click",
        fullscreenTerminal
    );

    $("#resetTerminal")?.addEventListener(
        "click",
        resetTerminal
    );

    $("#networkSearch")?.addEventListener(
        "input",
        renderProviders
    );

    $("#networkCategory")?.addEventListener(
        "change",
        renderProviders
    );

    renderIntegrations();
    renderProviders();

    console.log(
        "GLOBAL PILGRIM LIVE SYSTEM INITIALISED"
    );
}

/* =====================================================
   START APPLICATION
   ===================================================== */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initialiseApplication
    );
} else {
    initialiseApplication();
}

addEventListener("change",renderProviders);renderProviders();
// live
