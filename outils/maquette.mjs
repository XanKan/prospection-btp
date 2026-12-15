// Maquette de l'outil sans identifiants (15/12/2026) : copie index.html en remplaçant la session Supabase et
// l'API prospection-api par des données simulées, pour capturer les écrans dans Edge sans se connecter.
// Usage : node outils/maquette.mjs index.html <dossier-de-sortie>
//   puis msedge --headless=new --screenshot=auto.png --window-size=1440,1400 --virtual-time-budget=7000 "file:///<dossier>/mock.html#auto"
//   (#tpl, #log… ; ajoutez ",more" pour ouvrir le menu Plus, ",dark" pour le mode sombre). Les corps des modèles sont lus dans
//   PILOZ-APP/docs/prospection/modeles-business-2026-12-15.json. Ne pas publier mock.html (clé anonyme du projet, comme index.html).

import fs from "node:fs";
const [,, src, out] = process.argv;
const html = fs.readFileSync(src, "utf8");
const modeles = JSON.parse(fs.readFileSync("C:/PILOZ/PILOZ-APP/docs/prospection/modeles-business-2026-12-15.json", "utf8")).modeles;
const now = Date.now(), iso = ms => new Date(ms).toISOString();
const boites = ["quentin@erp-btp-piloz.fr", "chantier@erp-btp-piloz.fr", "planning@erp-btp-piloz.fr", "ethan@erp-btp-piloz.fr", "louis@erp-btp-piloz.fr", "", "", "contact@querax.fr"];
const settings = {
  id: 1, boites, paused: true, reply_to: "contact@piloz.fr", autopilot: true, boite_max: 300, daily_cap: 2500, send_days: [1,2,3,4,5,6],
  video_url: "https://www.youtube.com/watch?v=UycAnUQzzYg", file_cible: 20000, resend_max: 1800, window_end: "19:00:00", window_start: "06:30:00",
  resend_from: "contact@erp-btp-piloz.fr", resend_reply_to: "contact@piloz.fr", send_pauses: [], sender_name: "PILOZ - CRM BTP", sender_email: "contact@piloz.fr", sender_email_2: "commercial@piloz.fr",
  warmup_step: 10, warmup_start: 20, warmup_enabled: false, boite_palier: 300, boites_debut: "2026-10-21", boites_actives: boites.filter(Boolean), pause_reason: "Mis en pause manuellement.",
  last_run_at: iso(now - 3 * 864e5), next_send_at: iso(now - 3 * 864e5), muettes_seuil: 3, comptoir_actif: true, followup1_days: 2, followup2_days: 7, followup_since: "2026-09-30T22:00:00+00:00",
  followup_enabled: true, followup_opened_only: true, alertes_actives: true, autopilot_batch: 150, autopilot_min_score: 0, boites_piloz_max: 400, relances_piloz_max: 300, relance_tous_max: 300, relance_tous_jours: 3,
  max_gap_seconds: 7, min_gap_seconds: 5, max_consecutive_errors: 3, consecutive_errors: 0, require_first_name: false, format_leger_part: 0, reseller_paused: false, reseller_daily_max: 6,
  reseller_target: { effs: ["02","03","11","12"], nafs: ["62.02A","62.09Z","46.51Z","47.41Z"], exclude_deps: ["22","29","35","56","44","49","53","72","85"] },
  fournisseurs_max_heure: { sfr: 10, free: 10, apple: 10, gmail: 30, yahoo: 10, orange: 40, laposte: 10, bouygues: 10, microsoft: 50 },
  autopilot_target: { deps: [], effs: ["01","02","03","11","12","21","22"], sect: ["41","42","43"], bareme: "2026-11-23", marches: true, metiers: ["41.20A","41.20B","43.11Z","43.21A","43.22A","43.29A","43.31Z","43.32A","43.33Z","43.34Z","43.91A","43.99A"], tousRge: true },
  sourcing_cursor: { i: 3219, order: Array.from({ length: 40 }, (_, i) => `${String(i + 1).padStart(2, "0")}|11`), done: Array.from({ length: 23 }, (_, i) => `${String(i + 1).padStart(2, "0")}|11`), passes: 1, passAt: iso(now - 4 * 864e5) },
  last_sourcing_at: iso(now - 3 * 864e5),
  last_sourcing_report: { at: iso(now - 3 * 864e5), web: { sites: 2, emails: 2, examined: 9, searches: 0 }, added: 2, known: 2535, pages: 99, bodacc: { day: "2026-12-12", added: 0, annonces: 0, reprises: 0, dirigeants: 0, entreprises: 0 }, errors: 0, marches: { added: 0, total: 4827, marches: 200, entreprises: 7 }, scanned: 2402, lowScore: 0, exhausted: false, withEmail: 10, noFirstName: 0 },
  reseller_last_sourcing_at: iso(now - 3 * 864e5), reseller_last_report: { at: iso(now - 3 * 864e5), added: 9, known: 29, pages: 13, errors: 0, no_site: 56, scanned: 114, no_email: 3, exhausted: false, no_signal: 17 },
  signature: "Quentin\nDirection | PILOZ\ncontact@piloz.fr\npiloz.fr\nLe logiciel de pilotage des entreprises du BTP\n[📅 Réserver un créneau de 15 min →](https://piloz.fr/#contact)",
  footer_identity: "Piloz · logiciel de gestion pour les entreprises du BTP · https://piloz.fr",
  client_signature: "Quentin\nDirection | Piloz\ncontact@piloz.fr\npiloz.fr", updated_at: iso(now - 3 * 864e5),
};
const templates = modeles.map(m => ({ id: "t-" + m.key, name: m.name, subject: m.subject, body: m.body, active: true, kind: m.kind, campaign: "btp", updated_at: iso(now - 3600e3), archived_at: null, objets: m.objets || [] }));
templates.push({ id: "t-marches", name: "Marchés publics gratuits (E) · test 60 %", subject: "{prenom|Bonjour}, un appel d'offres pour votre métier dans le {departement}", body: "{bonjour},\n\n…", active: true, kind: "initial", campaign: "btp", updated_at: iso(now - 864e5), archived_at: null });
templates.push({ id: "t-rv1", name: "Revendeurs : premier contact", subject: "Vos clients du bâtiment ont-ils un CRM ?", body: "{bonjour},\n\n…", active: true, kind: "initial", campaign: "revendeur", updated_at: iso(now - 864e5), archived_at: null });
const companies = ["Dupont Bâtiment", "Martin Rénovation", "SARL Lefèvre Couverture", "Électricité Girard", "Maçonnerie Rossi", "Plomberie Bernard", "Menuiserie Dubois", "Carrelage Moreau"];
const recent = companies.map((c, i) => ({ id: "m" + i, company: c, email: "contact@exemple" + i + ".fr", sent_at: iso(now - (i + 1) * 3600e3 * 9), origin: i % 3 ? "autopilote" : "manuel", opened_at: i % 2 ? iso(now - i * 3600e3) : null, video_clicked_at: null, site_clicked_at: i === 1 ? iso(now - 3600e3) : null, scanner_at: i % 4 === 0 ? iso(now - i * 3600e3) : null, kind: "initial" }));
const perDay = {}; for (let i = 45; i >= 0; i--) { const d = new Date(now - i * 864e5); const k = d.toLocaleDateString("fr-CA", { timeZone: "Europe/Paris" }); const we = [0, 6].includes(d.getDay()); perDay[k] = i < 3 ? { p: 0, r: 0 } : { p: we ? 0 : 1800 + Math.round(Math.sin(i) * 500), r: we ? 0 : 400 + Math.round(Math.cos(i) * 120) }; }
const state = {
  settings, templates, counts: { queued: 12840, queued_btp: 12790, sendable: 12790, sent: 61420, failed: 318, skipped: 1204, suppressions: 4210 }, sentToday: 0, capToday: 2500, status: "paused", missing: [],
  smtp: { configured: true, host: "smtp.hostinger.com", port: 465, second: { address: "commercial@piloz.fr", configured: true }, boites: boites.map(a => ({ address: a, password: !!a, token: !!a })), resend: { address: "contact@erp-btp-piloz.fr", configured: true, max: 1800, reply_to: "contact@piloz.fr" } },
  search: { configured: true }, scanned: { total: 183400, sites: 61200, emails: 38100, today: 0, emails_today: 0 }, recent, perDay, adminEmail: "admin@piloz.fr",
  tracking: { opened: 9800, video: 420, site: 1310, scanner: 15600 }, followups: { due: 0, sent: 24100, sent_today: 0, replied: 610 }, quotas: { nouvelles: { envoyes: 0, plafond: 1800 }, piloz: { envoyes: 0, plafond: 300 } },
  revendeurs: { paused: false, daily_max: 6, target: settings.reseller_target, last_sourcing_at: settings.reseller_last_sourcing_at, last_report: settings.reseller_last_report, counts: { queued: 41, sent: 812, sent_today: 0, opened: 160, clicked: 38, replied: 21 } }, calculeLe: iso(now - 600e3),
};
const boxStats = boites.filter(Boolean).map((address, i) => ({ address, aujourdhui: 0, premiers: 9000 + i * 700, relances: 3800 + i * 200, ouverts: 1400 + i * 90, clics: 260 + i * 20, reponses: 90 + i * 8, jours: Array.from({ length: 14 }, (_, j) => ({ envoyes: j > 10 ? 0 : 250 + ((j * 37) % 90), relances: j > 10 ? 0 : 60 + ((j * 13) % 30) })) }));
const MOCK = {
  state, "dashboard.extra": { calcule_le: iso(now - 600e3), funnel: { premiers: 61420, relances: 24100, ouverts: 9800, clics: 1730, reponses: 610, demo: 88, comptes: [{ entreprise: "Dupont Bâtiment", verifie: true }, { entreprise: "Martin Rénovation", verifie: false }] }, boxes: boxStats, repliesToRead: 3 },
  "parcours.stats": { parcours: { contactes: 61420, clics: 1730, pages: 1210, inscriptions: 402, demandes: 96, comptes: 31, accueil: 12, pauses: 140, recontacts: 38, bonnes_personnes: 27, transmis: 25, bodacc: 210, mesure_depuis: "2026-11-01" } },
  "delivrabilite.stats": { fournisseurs: ["orange", "gmail", "microsoft", "free", "sfr", "yahoo", "laposte", "bouygues", "apple"].map((f, i) => ({ fournisseur: f, derniere_heure: 0, en_file: 1200 - i * 120, envoyes: 8000 - i * 700, ouverts: 900 - i * 80, rebonds: 40 - i * 3 })), jours: [] },
  "queue.facets": { effectifs: [], metiers: [] }, "queue.list": { items: [], total: 0, page: 1, size: 50 }, "replies.list": { items: [], tally: {} }, "suppressions.list": { items: [], total: 0 },
  "negoces.state": { negoces: [], comptoir_actif: true, stats: {}, journal: [] }, "reseau.state": { posts: [], ready: false }, "tiktok.liste": { videos: [] }, "insta.state": { publications: [] }, "espaces.state": { candidates: [], sent: [] }, "optim.state": {}, "boxes.stats": { boxes: boxStats, templates: [], tests: [] },
};
const mock = `(function(){
  const session = { access_token: "mock", user: { email: "admin@piloz.fr" } };
  const fake = { auth: { getSession: async () => ({ data: { session } }), refreshSession: async () => ({ data: { session }, error: null }), signOut: async () => ({}), signInWithPassword: async () => ({}), mfa: { listFactors: async () => ({ data: { totp: [] } }), challengeAndVerify: async () => ({}) } },
    storage: { from() { return { getPublicUrl: () => ({ data: { publicUrl: "" } }), upload: async () => ({}), uploadToSignedUrl: async () => ({}) }; } } };
  window.supabase.createClient = () => fake;
  const MOCK = ${JSON.stringify(MOCK)};
  const API = "https://dbwuavmjscljuhrhaetl.supabase.co/functions/v1/prospection-api";
  const realFetch = window.fetch.bind(window);
  window.fetch = function(url, opts){
    if (String(url) === API){
      let a = ""; try { a = JSON.parse(opts.body).action; } catch(e){}
      const d = Object.prototype.hasOwnProperty.call(MOCK, a) ? MOCK[a] : {};
      return Promise.resolve(new Response(JSON.stringify(d), { status: 200, headers: { "Content-Type": "application/json" } }));
    }
    return realFetch(url, opts);
  };
  const parts = (location.hash || "").slice(1).split(",");
  if (parts.includes("dark")){ document.documentElement.dataset.theme = "dark"; document.documentElement.style.colorScheme = "dark"; }
  window.addEventListener("load", () => { const v = parts[0]; if (v) setTimeout(() => { const b = document.querySelector('.nav-b[data-view="' + v + '"]'); if (b) b.click(); if (parts.includes("more")){ const d = document.getElementById("navMore"); if (d) d.open = true; } }, 900); });
})();`;
fs.writeFileSync(out + "/mock.js", mock);
const tag = '<script src="mock.js"></script>';
const anchor = 'crossorigin="anonymous"></script>';
if (html.split(anchor).length !== 2) throw new Error("anchor CDN");
fs.writeFileSync(out + "/mock.html", html.replace(anchor, anchor + "\n" + tag));
console.log("mock écrit :", out + "/mock.html", "modèles :", templates.length);
