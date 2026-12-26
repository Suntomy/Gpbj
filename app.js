const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const loginView=$("#loginView"), appView=$("#appView"), sidebar=$("#sidebar");
function login(){const u=$("#username").value.trim(),p=$("#password").value;if(u==="admin"&&p==="PilgrimDemo2026!"){loginView.classList.add("hidden");appView.classList.remove("hidden");$("#loginError").textContent="";}else{$("#loginError").textContent="Demo login not recognised. Check the displayed demo credentials.";}}
$("#loginBtn").addEventListener("click",login);
$("#password").addEventListener("keydown",e=>{if(e.key==="Enter")login();});
$("#logoutBtn").addEventListener("click",()=>{appView.classList.add("hidden");loginView.classList.remove("hidden");});
function showPage(name){$$(".page").forEach(p=>p.classList.toggle("active-page",p.id==="page-"+name));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));const btn=$(`.nav-item[data-page="${name}"]`);const label=btn?btn.innerText.trim().replace(/^[^\w]+/,""):name;$("#pageCrumb").textContent=label;$("#pageHeading").textContent=label==="Overview"?"Command overview":label;sidebar.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
$("#menuBtn").addEventListener("click",()=>sidebar.classList.toggle("open"));
$("#saveConfig").addEventListener("click",()=>{$("#saveStatus").textContent="Demo settings acknowledged. Configure persistence and secrets on the server before production.";});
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
