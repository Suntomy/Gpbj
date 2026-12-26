const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const loginView=$("#loginView"), appView=$("#appView"), sidebar=$("#sidebar");
function login(){const u=$("#username").value.trim(),p=$("#password").value;if(u==="admin"&&p==="PilgrimLive2026!"){loginView.classList.add("hidden");appView.classList.remove("hidden");$("#loginError").textContent="";}else{$("#loginError").textContent="Live login not recognised. Check the displayed Live credentials.";}}
$("#loginBtn").addEventListener("click",login);
$("#password").addEventListener("keydown",e=>{if(e.key==="Enter")login();});
$("#logoutBtn").addEventListener("click",()=>{appView.classList.add("hidden");loginView.classList.remove("hidden");});


function showPage(name){$$(".page").forEach(p=>p.classList.toggle("active-page",p.id==="page-"+name));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));const btn=$(`.nav-item[data-page="${name}"]`);const label=btn?btn.innerText.trim().replace(/^[^\w]+/,""):name;$("#pageCrumb").textContent=label;$("#pageHeading").textContent=label==="Overview"?"Command overview":label;sidebar.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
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

$$(".nav-item").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
$("#menuBtn").addEventListener("click",()=>sidebar.classList.toggle("open"));
$("#saveConfig").addEventListener("click",()=>{$("#saveStatus").textContent="Live settings acknowledged. Configure persistence and secrets on the server before production.";});
$("#minTerminal").addEventListener("click",()=>{$("#terminalGrid").classList.toggle("hidden");$("#minTerminal").textContent=$("#terminalGrid").classList.contains("hidden")?"Restore":"Minimise";});
$("#fullTerminal").addEventListener("click",()=>{const el=$("#terminalGrid");if(!document.fullscreenElement)el.requestFullscreen?.();else document.exitFullscreen?.();});
$("#resetTerminal").addEventListener("click",()=>{$("#terminalGrid").classList.remove("hidden");$("#minTerminal").textContent="Minimise";});
const integrations=[
["Payment providers","Connect licensed payment processors and settlement partners."],
["NIBSS","Nigerian interbank payment infrastructure; access requires approved participation."],
["International payment rails","Configure country-specific bank and remittance partners."],
["SMS gateway","OTP and transaction notifications through a contracted provider."],
["Email delivery","Transactional email, alerts and account communications."],
["KYC / identity","Identity verification, sanctions and business verification providers."],
["Cloud infrastructure","Hosting, database, backups, logging and secrets management."],
["Security / SIEM","Firewall, endpoint, intrusion detection and security event integrations."],
["Satellite / radio / TV","Authorised provider feeds and compatible receiver hardware."],
["Market data","Licensed foreign exchange, securities and digital asset data."]
];
$("#integrationList").innerHTML=integrations.map(x=>`<div class="integration-item"><b>${x[0]}</b><p>${x[1]}</p><span>NOT CONNECTED · CONFIGURATION REQUIRED</span></div>`).join("");
const providers=[
["Starlink","Satellite internet"],["Eutelsat OneWeb","Satellite internet"],["Viasat","Satellite internet"],["HughesNet","Satellite internet"],["SES","Satellite internet"],["Intelsat","Satellite internet"],["Yahsat","Satellite internet"],["Iridium","Satellite navigation"],["Globalstar","Satellite navigation"],["GPS / Galileo / GLONASS / BeiDou","Satellite navigation"],["MTN Nigeria","Mobile networks"],["Airtel Nigeria","Mobile networks"],["Globacom","Mobile networks"],["T2 Nigeria","Mobile networks"],["AWS","Cloud & infrastructure"],["Microsoft Azure","Cloud & infrastructure"],["Google Cloud","Cloud & infrastructure"],["Cloudflare","Cloud & infrastructure"],["Oracle Cloud","Cloud & infrastructure"],["DigitalOcean","Cloud & infrastructure"],["Cisco","Security"],["Fortinet","Security"],["Palo Alto Networks","Security"],["CrowdStrike","Security"],["Sophos","Security"],["DStv / GOtv","Broadcast & streaming"],["StarTimes","Broadcast & streaming"],["YouTube Live","Broadcast & streaming"],["Vimeo","Broadcast & streaming"],["SDR receiver","Radio technology"],["DAB+ / FM / AM","Radio technology"],["NIGCOMSAT","Nigerian infrastructure"],["NIBSS","Nigerian infrastructure"],["NCC / NBC","Nigerian infrastructure"]
];
function renderProviders(){const q=$("#networkSearch").value.toLowerCase(),cat=$("#networkCategory").value;$("#providerGrid").innerHTML=providers.filter(p=>(cat==="all"||p[1]===cat)&&(p[0]+" "+p[1]).toLowerCase().includes(q)).map(p=>`<div class="provider-card"><b>${p[0]}</b><p>${p[1]}</p><span>CATALOGUE ONLY · NOT CONNECTED</span></div>`).join("")||"<p class='muted'>No matching providers.</p>";}
$("#networkSearch").addEventListener("input",renderProviders);$("#networkCategory").addEventListener("change",renderProviders);renderProviders();
// The prototype deliberately does not persist API secrets or session tokens in browser storage.
