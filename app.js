"use strict";
{
const C = window.INVITATION, $ = id => document.getElementById(id);
const el = (tag, texte, classe) => { const e = document.createElement(tag); if (texte != null) e.textContent = texte; if (classe) e.className = classe; return e; };
const mettre = (id, t) => { $(id).textContent = t; };
const debut = new Date(C.debut), fin = new Date(C.fin), JOUR = 864e5;
const nomJour = (d, w) => new Intl.DateTimeFormat("fr-FR", { weekday: w || "long", timeZone: "Africa/Ouagadougou" }).format(d);
const dateLongue = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Ouagadougou" }).format(debut);
const Date1 = dateLongue[0].toUpperCase() + dateLongue.slice(1);
const wa = (numero, texte) => "https://wa.me/" + String(numero).replace(/\D/g, "") + "?text=" + encodeURIComponent(texte);
const versMaps = lieu => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lieu);


/* Textes */
mettre("logo", C.mairie); mettre("voile-haut", C.mairie); mettre("fonction", C.fonction); mettre("type", C.type); mettre("date", Date1 + ", " + C.ville);
{ const [un, ...suite] = C.nom.split(" "); [un, suite.join(" ")].filter(Boolean).forEach(m => $("prenom").append(el("span", m), " ")); }
mettre("titre-mot", C.titreMot); mettre("mot", C.mot); mettre("organisateur", C.organisateur); mettre("limite", C.reponseAvant);
mettre("pied-noms", C.nom + ", " + C.fonction); mettre("pied-date", dateLongue[0].toUpperCase() + dateLongue.slice(1) + ", " + C.ville);
if (C.photos.accueil) { $("photo-accueil").src = C.photos.accueil; $("photo-accueil").alt = C.descriptions.accueil; } else { $("photo-accueil").hidden = true; $("accueil").classList.add("sans-photo"); }

/* Une chaise vue d'en haut, tournée vers le pupitre */
const dessin = (n, a) => { const e = document.createElementNS("http://www.w3.org/2000/svg", n); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
function chaises(svg, rangs, faire) {
  rangs.forEach(([rayon, n, marge], k) => { for (let i = 0; i < n; i++) {
    const deg = -90 + (n === 1 ? 0 : (i / (n - 1) - .5) * (180 - 2 * marge)), a = deg * Math.PI / 180;
    const g = dessin("g", { transform: "translate(" + (rayon * Math.cos(a)).toFixed(1) + " " + (rayon * Math.sin(a)).toFixed(1) + ") rotate(" + (deg + 90).toFixed(1) + ")" }), c = dessin("g", { class: "chaise" });
    c.append(dessin("rect", { x: -19, y: -14, width: 38, height: 36, rx: 10 }), dessin("path", { d: "M-27 4V-8A17 17 0 0 1 -10 -25H10A17 17 0 0 1 27 -8V4" }));
    g.append(c); svg.append(g); if (faire) faire(c, g, k, i, n);
  } });
}
$("rangs").setAttribute("viewBox", "-1300 -1300 2600 1300");
chaises($("rangs"), [[420, 15, 0], [520, 19, 0], [620, 23, 0], [720, 27, 0], [820, 31, 0], [920, 35, 0], [1020, 39, 0], [1120, 43, 0], [1220, 47, 0]]);

/* La priorité de l'invité : la même dans la page et dans le formulaire */
const Q = C.question && C.question.choix.length ? C.question : null;
if (Q) {
  mettre("question-titre", Q.titre); mettre("question-texte", Q.texte);
  if (C.photos.salle) { $("photo-salle").src = C.photos.salle; $("photo-salle").alt = C.descriptions.salle; } else { $("photo-salle").hidden = true; $("question").classList.add("sans-photo"); }
  $("qualite").append(new Option("Je n'ai pas encore choisi", ""));
  const marquer = v => { [...$("priorites").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === v)); mettre("priorite-note", v ? "C'est noté. Votre priorité partira avec votre réponse." : ""); };
  Q.choix.forEach(q => { $("qualite").append(new Option(q, q)); const b = el("button", q); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.addEventListener("click", () => { const v = b.getAttribute("aria-pressed") === "true" ? "" : q; $("qualite").value = v; marquer(v); }); $("priorites").append(b); });
  $("qualite").addEventListener("change", () => marquer($("qualite").value));
} else { $("question").hidden = $("bloc-priorite").hidden = true; document.querySelectorAll('a[href="#question"]').forEach(a => a.remove()); }
C.pratique.forEach(p => { const d = el("div"); d.append(el("dt", p.titre), el("dd", p.texte)); $("conseils").append(d); });
$("demo").hidden = !C.demo;
$("contact").href = wa(C.whatsapp, "Bonjour, j'ai une question sur " + C.evenement + ".");
if (C.signature.whatsapp) {
  const a = el("a", C.signature.texte); a.href = wa(C.signature.whatsapp, "Bonjour, je voudrais une invitation comme celle pour " + C.evenement + ".");
  a.target = "_blank"; a.rel = "noopener noreferrer"; $("signature").append(a);
} else mettre("signature", C.signature.texte);
$("signe").hidden = !C.signature.texte;

/* Lien personnalisé : index.html?invite=Tante Fati */
const invite = (new URLSearchParams(location.search).get("invite") || "").trim().slice(0, 60);
mettre("pour", invite ? invite + ", une place vous attend" : "Une place vous attend");
if (invite) $("nom").value = invite;
mettre("voile-texte", invite ? invite + ", votre place est ici." : "Votre place est ici.");

/* Temps restant, en une phrase */
const jours = Math.floor(debut / JOUR) - Math.floor(Date.now() / JOUR);
if (jours < 0) mettre("pour", "Merci d'être venus");
mettre("attente", jours > 1 ? "Dans " + jours + " jours, à " + C.programme[0].heure : jours === 1 ? "C'est demain, à " + C.programme[0].heure : jours === 0 ? "C'est aujourd'hui" : "Merci d'avoir été là");

/* Nom long : il rétrécit pour tenir sur l'écran */
function ajuster() {
  const t = $("prenom"); t.style.fontSize = "";
  const s = getComputedStyle(t.parentElement), place = t.parentElement.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), r = document.createRange(); r.selectNodeContents(t);
  const large = r.getBoundingClientRect().width;
  if (place > 0 && large > place) t.style.fontSize = Math.floor(parseFloat(getComputedStyle(t).fontSize) * place / large) + "px";
}
ajuster(); addEventListener("resize", ajuster); document.fonts.ready.then(ajuster); addEventListener("load", ajuster);

/* Programme : les chaises se remplissent au fil de la matinée */
C.programme.forEach(p => {
  const li = el("li"), aide = el("div", null, "aide");
  li.append(el("p", p.heure, "heure"), el("h3", p.titre), el("p", p.lieu, "ou"), el("p", p.detail));
  if (p.contact) { const t = el("p", null, "guide"); t.append(el("b", p.contact.nom), " " + p.contact.accueil + "\u00a0: ", el("span", p.contact.numero)); li.append(t); }
  if (p.recherche) { const a = el("a", "Itinéraire", "btn plein"); a.href = versMaps(p.recherche); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", "Itinéraire vers " + p.lieu); aide.append(a); }
  if (p.contact) { const a = el("a", "Appeler " + p.contact.nom, "btn trait"); a.href = "tel:" + p.contact.numero.replace(/[^+\d]/g, ""); aide.append(a); }
  if (aide.childElementCount) li.append(aide);
  $("etapes").append(li);
});
/* Lieu */
mettre("lieu-nom", C.lieu.nom); mettre("lieu-adresse", C.lieu.adresse); mettre("lieu-repere", C.lieu.repere);
$("itineraire").href = versMaps(C.lieu.recherche);
$("carte").src = "https://www.google.com/maps?q=" + encodeURIComponent(C.lieu.recherche) + "&z=14&hl=fr&output=embed";

const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Agenda (.ics : iPhone, Android, ordinateur) */
$("agenda").addEventListener("click", () => {
  const f = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, ""), s = t => t.replace(/([\\,;])/g, "\\$1");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitation//FR", "BEGIN:VEVENT", "UID:" + f(debut) + "@invitation", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(debut), "DTEND:" + f(fin), "SUMMARY:" + s(C.evenement[0].toUpperCase() + C.evenement.slice(1)), "LOCATION:" + s(C.programme[0].lieu), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = el("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "installation.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});

/* Réponse */
const form = $("formulaire"), CLE = "reponses-" + C.debut + C.nom;
const lire = () => { try { const r = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(r) ? r : []; } catch { return []; } };
let idReponse = null;
const erreur = (champs, id, t) => { mettre(id, t); champs.forEach(c => t ? c.setAttribute("aria-invalid", "true") : c.removeAttribute("aria-invalid")); };
const radios = [...form.elements.vient];
const vientOK = () => form.elements.vient.value !== "";
radios.forEach(r => r.addEventListener("change", () => { $("bloc-nombre").hidden = r.value === "non"; erreur(radios, "err-vient", ""); }));
$("nom").addEventListener("input", () => { if ($("nom").value.trim()) erreur([$("nom")], "err-nom", ""); });
const nouvelId = () => [...crypto.getRandomValues(new Uint8Array(16))].map(o => o.toString(16).padStart(2, "0")).join("");
/* Envoi au tableau en ligne. En cas d'échec, la réponse part par WhatsApp. */
async function envoyer(r) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try {
    const rep = await fetch(C.listeEnLigne, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...r, site_web: $("site_web").value }), signal: c.signal });
    return rep.ok && (await rep.json()).ok === true;
  } catch { return false; } finally { clearTimeout(t); }
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  if ($("envoyer").disabled) return;
  const nom = $("nom").value.trim();
  erreur([$("nom")], "err-nom", nom ? "" : "Écrivez votre nom pour que nous sachions qui répond.");
  erreur(radios, "err-vient", vientOK() ? "" : "Choisissez l'une des deux réponses.");
  if (!nom) return $("nom").focus();
  if (!vientOK()) return radios[0].focus();
  const vient = form.elements.vient.value === "oui";
  const r = { id: idReponse || (idReponse = nouvelId()), nom, vient, nombre: vient ? Number($("nombre").value) : 0, message: "" };
  const structure = $("message").value.trim();
  r.message = [Q && $("qualite").value ? "Priorité : " + $("qualite").value[0].toLowerCase() + $("qualite").value.slice(1) : "", structure].filter(Boolean).join(". ");
  let enregistre = false;
  if (C.listeEnLigne) {
    $("envoyer").disabled = true; mettre("envoyer", "Envoi en cours…");
    enregistre = await envoyer(r);
    $("envoyer").disabled = false; mettre("envoyer", "Envoyer ma réponse");
  } else try { localStorage.setItem(CLE, JSON.stringify([...lire().filter(x => x.id !== r.id), r])); } catch {}
  if (vient) dessinerPasse(r);
  $("passe").hidden = $("garder").hidden = !vient;
  mettre("merci-titre", vient ? "Votre place est réservée" : "Merci de nous prévenir, " + nom);
  mettre("merci-texte", enregistre ? "Votre réponse est enregistrée." + (vient ? " Montrez ce chevalet à l'entrée." : "")
    : (C.listeEnLigne ? "L'enregistrement n'a pas fonctionné. " : "Dernière étape. ") + "Envoyez votre réponse sur WhatsApp. Le message est déjà écrit.");
  mettre("merci-wa", enregistre ? "Prévenir aussi sur WhatsApp" : "Envoyer sur WhatsApp");
  $("merci-wa").className = "btn large " + (enregistre ? "trait" : "plein");
  $("merci-wa").href = wa(C.whatsapp, (vient ? "Bonjour, ici " + nom + ". Je confirme ma présence à " + C.evenement + ". Nombre de personnes : " + r.nombre + "." : "Bonjour, ici " + nom + ". Je ne pourrai pas être à " + C.evenement + ".") + (r.message ? "\n" + r.message : ""));
  form.hidden = true; $("merci").hidden = false; $("merci").focus();
  $("reponse").scrollIntoView({ behavior: calme ? "auto" : "smooth" });
});
$("modifier").addEventListener("click", () => { form.hidden = false; $("merci").hidden = true; $("nom").focus(); });

/* Le chevalet de l'invité : une image au format d'un statut WhatsApp */
function dessinerPasse(r) {
  const c = $("passe"), x = c.getContext("2d"), M = "'Young Serif', serif", T = "'Albert Sans', system-ui, sans-serif", N = "#2a1038";
  const ecrire = (t, y, taille, police, couleur, max) => { let k = taille; do { x.font = police.replace("%", k); k -= 2; } while (x.measureText(t).width > max && k > 34); while (x.measureText(t).width > max && t.length > 4) t = t.slice(0, -2) + "…"; x.fillStyle = couleur; x.fillText(t, 540, y); };
  x.textAlign = "center"; x.fillStyle = "#c9b6ff"; x.fillRect(0, 0, 1080, 1350);
  [[270, 9], [375, 13], [480, 17]].forEach(([R, n], k) => { for (let i = 0; i < n; i++) {
    const a = -Math.PI + Math.PI * i / (n - 1), moi = k === 1 && i === 6; if (Math.sin(a) > -.25) continue;
    x.save(); x.translate(540 + R * Math.cos(a), 710 + R * Math.sin(a)); x.rotate(a + Math.PI / 2); x.scale(1.5, 1.5); x.strokeStyle = N; x.lineWidth = 4; x.lineCap = "round";
    x.fillStyle = moi ? "#ff8a3d" : "#fff"; x.beginPath(); x.roundRect(-19, -14, 38, 36, 10); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-27, 4); x.lineTo(-27, -8); x.arc(-10, -8, 17, Math.PI, 1.5 * Math.PI); x.lineTo(10, -25); x.arc(10, -8, 17, 1.5 * Math.PI, 0); x.lineTo(27, 4); x.stroke(); x.restore();
  } });
  x.fillStyle = "#c9b6ff"; x.fillRect(0, 845, 1080, 505);
  x.fillStyle = "#1c0927"; x.beginPath(); x.moveTo(110, 990); x.lineTo(970, 990); x.lineTo(1030, 1050); x.lineTo(50, 1050); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.moveTo(110, 640); x.lineTo(970, 640); x.lineTo(1010, 1020); x.lineTo(70, 1020); x.fill();
  x.fillStyle = "#ff8a3d"; x.beginPath(); x.moveTo(110, 640); x.lineTo(970, 640); x.lineTo(972, 662); x.lineTo(108, 662); x.fill();
  ecrire(C.mairie, 115, 40, "800 %px " + T, N, 940);
  ecrire("Place réservée", 752, 42, "600 %px " + T, N, 800);
  ecrire(r.nom, 890, 118, "400 %px " + M, N, 800);
  if (r.nombre > 1) ecrire(r.nombre + " personnes", 968, 38, "400 %px " + T, N, 800);
  ecrire(C.type, 1150, 50, "400 %px " + M, N, 940);
  ecrire(C.nom + ", " + C.fonction, 1212, 38, "600 %px " + T, N, 940);
  ecrire(Date1 + ", " + C.programme[0].heure, 1266, 38, "400 %px " + T, N, 940);
  c.setAttribute("aria-label", "Place réservée au nom de " + r.nom);
}
$("garder").addEventListener("click", () => $("passe").toBlob(b => {
  const a = el("a"); a.href = URL.createObjectURL(b); a.download = "mon-chevalet.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}, "image/png"));

/* Ouverture : on la passe si le lien mène déjà à une rubrique */
const voile = $("voile"), racine = document.documentElement, reste = [document.querySelector(".tete"), $("contenu"), document.querySelector("footer"), $("barre")];
const fermeture = o => { reste.forEach(e => { e.inert = o; }); racine.classList.toggle("ferme", o); };
/* La salle vue d'en haut : tout le monde arrive, une chaise reste libre */
let maChaise;
$("plan").setAttribute("viewBox", "-460 -445 920 490");
chaises($("plan"), [[170, 7, 4], [250, 11, 3], [330, 15, 2], [410, 19, 2]], (c, g, k, i, n) => {
  if (k === 1 && i === (n - 1) / 2) { maChaise = c; c.classList.add("libre"); g.append(dessin("circle", { r: 60, fill: "transparent", class: "zone" })); g.addEventListener("click", asseoir); }
  else if ((i * 7 + k * 5) % 11 !== 3) { c.classList.add("prise"); c.style.setProperty("--d", (((i * 37 + k * 53) % 100) / 100 * 1.5).toFixed(2) + "s"); }
});
$("plan").append(dessin("path", { class: "pupitre", d: "M-62 4H62L48 34H-48Z" }));
let assis = false;
function asseoir() {
  if (assis) return; assis = true;
  const b = maChaise.getBoundingClientRect(), o = $("onde");
  o.style.left = b.left + b.width / 2 + "px"; o.style.top = b.top + b.height / 2 + "px";
  o.style.setProperty("--k", Math.ceil(2.2 * Math.hypot(innerWidth, innerHeight) / 40));
  maChaise.classList.add("moi"); voile.classList.add("assis"); mettre("voile-texte", "Bienvenue."); $("ouvrir").disabled = true;
  setTimeout(() => { voile.classList.add("ouvert"); racine.classList.remove("avant"); document.body.classList.add("jour"); fermeture(false); }, calme ? 300 : 1350);
  setTimeout(() => { voile.hidden = true; }, calme ? 300 : 2200);
}
if (location.hash) voile.hidden = true;
else { racine.classList.add("avant"); fermeture(true); $("ouvrir").focus({ preventScroll: true }); }
$("ouvrir").addEventListener("click", asseoir);

/* En-tête et barre rapide */
let surAccueil = true, surReponse = false;
const barre = () => $("barre").classList.toggle("visible", !surAccueil && !surReponse);
new IntersectionObserver(es => { surAccueil = es[0].isIntersecting; barre(); }, { rootMargin: "-64px 0px 0px" }).observe($("accueil"));
new IntersectionObserver(es => { surReponse = es[0].isIntersecting; barre(); }, { rootMargin: "0px 0px -20%" }).observe($("reponse"));

const haut = () => document.body.classList.toggle("sur-accueil", scrollY < 40);
haut(); addEventListener("scroll", haut, { passive: true });

/* Mouvement au défilement */
const etapes = [...$("etapes").children], borne = v => Math.min(1, Math.max(0, v));
let prevu = false, attente = [];
const defiler = () => {
  prevu = false;
  const h = innerHeight, y = scrollY, c = $("course").getBoundingClientRect();
  const vus = [];
  if (attente.length) { const fin = y + h >= document.documentElement.scrollHeight - 4; attente.forEach(e => { if (fin || e.getBoundingClientRect().top < h * .88) vus.push(e); }); }
  if (c.top < h && c.bottom > 0) {
    const couche = matchMedia("(min-width: 1101px)").matches;
    const p = couche ? borne((h * .75 - c.top) / (h * .55)) : borne((h * .5 - c.top) / c.height);
    $("course").style.setProperty("--p", p.toFixed(4));
    etapes.forEach((e, i) => { const r = e.getBoundingClientRect(); e.classList.toggle("faite", couche ? p >= i / etapes.length : c.top + p * c.height >= r.top + 10); });
  }
  vus.forEach(e => e.classList.add("la")); if (vus.length) attente = attente.filter(e => !vus.includes(e));
};
const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(defiler); } };
addEventListener("scroll", demander, { passive: true }); addEventListener("resize", demander); addEventListener("load", demander);
if (!calme) {
  const guetter = (choix, classe) => document.querySelectorAll(choix).forEach(e => { e.classList.add(classe); attente.push(e); });
  guetter(".mot h2, #mot, .question h2, #question-texte, .priorites button, .programme h2, .pratique h2, .pratique dl>div, .lieu h2, .reponse h2, .etapes li, #formulaire>*, .pied>*", "monte");
}
defiler();

/* Menu mobile */
const menu = $("menu"), burger = $("burger");
const ouvrir = o => { menu.classList.toggle("ouvert", o); burger.setAttribute("aria-expanded", o); if (o) { $("fermer").focus(); } };
const estOuvert = () => menu.classList.contains("ouvert");
burger.addEventListener("click", () => ouvrir(true));
$("fermer").addEventListener("click", () => { ouvrir(false); burger.focus(); });
menu.addEventListener("click", e => { if (e.target.closest("a")) ouvrir(false); });
document.addEventListener("click", e => { if (estOuvert() && !menu.contains(e.target) && !burger.contains(e.target)) ouvrir(false); });
document.addEventListener("keydown", e => {
  if (!estOuvert()) return;
  if (e.key === "Escape") { ouvrir(false); burger.focus(); }
  if (e.key === "Tab") {
    const f = [...menu.querySelectorAll("button,a:not([hidden])")], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* Rubrique en cours */
const liens = [...menu.querySelectorAll("a")];
const vue = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(l => l.hash === "#" + e.target.id ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")); }), { rootMargin: "-45% 0px -50%" });
document.querySelectorAll("main section").forEach(s => vue.observe(s));
}
