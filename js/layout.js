// En-tête, pied de page et icônes communs à toutes les pages.
(function () {
  const H = window.CONFIG.hopital;
  const tel = (n) => "tel:" + n.replace(/\s/g, "");

  const ICONES = {
    tel: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    lieu: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    horloge: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    coeur: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    ambulance: '<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.3a4 4 0 0 0-1.2-2.8L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M6 8v4M4 10h4"/>',
    medecin: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
    equipement: '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
    bebe: '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
    enfant: '<circle cx="12" cy="5" r="3"/><path d="M9 22v-6H7l2-8h6l2 8h-2v6"/>',
    radio: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 7v10M8 9h8M8 13h8M10 17h4"/>',
    labo: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    bistouri: '<path d="m14 4 6 6-11 11H3v-6z"/><path d="m12 6 6 6"/>',
    oeil: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    accueil: '<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M10 21v-5h4v5"/>',
    lit: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20"/><path d="M6 8v9"/>',
    dossier: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 12h6M9 16h6"/>',
    observation: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    calendrier: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    malette: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    recherche: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    fleche: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
    bouclier: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    equipe: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'
  };
  window.icone = (nom, cls = "icone") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nom] || ""}</svg>`;

  const page = document.body.dataset.page || "";
  const lien = (href, texte, id) => `<a href="${href}" class="${page === id ? "actif" : ""}">${texte}</a>`;

  const entete = `
  <div class="bandeau">
    <div class="conteneur">
      <div class="gauche">
        <span class="masquer-mobile">${icone("horloge")} Ouvert 24h/24 · 7j/7</span>
        <span class="masquer-mobile">${icone("mail")} <a href="mailto:${H.email}">${H.email}</a></span>
      </div>
      <a class="urg" href="${tel(H.telUrgence)}">${icone("ambulance")} Urgences : ${H.telUrgence}</a>
    </div>
  </div>
  <header class="entete">
    <div class="conteneur">
      <a class="marque" href="index.html" aria-label="Accueil — ${H.nom}">
        <span class="logo"><img src="assets/img/logo.webp" alt="">LG</span>
        <span><strong>C.H. La Grâce</strong><span>FOGRA · Muanda</span></span>
      </a>
      <button class="burger" aria-label="Ouvrir le menu" aria-expanded="false">${icone("menu")}</button>
      <nav class="nav" aria-label="Navigation principale">
        ${lien("index.html", "Accueil", "accueil")}
        ${lien("a-propos.html", "L'hôpital", "apropos")}
        ${lien("services.html", "Services", "services")}
        ${lien("carrieres.html", "Carrières", "carrieres")}
        ${lien("suivi.html", "Suivre ma candidature", "suivi")}
        ${lien("contact.html", "Contact", "contact")}
        <a class="btn btn-primaire btn-petit" href="contact.html#rendez-vous">${icone("calendrier")} Rendez-vous</a>
      </nav>
    </div>
  </header>`;

  const pied = `
  <footer class="pied-page">
    <div class="conteneur">
      <div class="grille">
        <div>
          <a class="marque" href="index.html"><span class="logo"><img src="assets/img/logo.webp" alt="">LG</span>
            <span><strong>${H.nom}</strong><span>FOGRA · Muanda</span></span></a>
          <p style="margin-top:16px">À vos côtés pour votre santé, à Muanda. Des soins de qualité, de jour comme de nuit, depuis 1991.</p>
        </div>
        <div>
          <h4>Le centre</h4>
          <ul>
            <li><a href="a-propos.html">Notre histoire</a></li>
            <li><a href="services.html">Nos services</a></li>
            <li><a href="index.html#actualites">Conseils santé</a></li>
            <li><a href="contact.html">Nous trouver</a></li>
          </ul>
        </div>
        <div>
          <h4>Carrières</h4>
          <ul>
            <li><a href="carrieres.html">Offres d'emploi</a></li>
            <li><a href="carrieres.html#candidature-spontanee">Candidature spontanée</a></li>
            <li><a href="suivi.html">Suivre mon dossier</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>${H.adresse}</li>
            <li>Standard : <a href="${tel(H.telStandard)}">${H.telStandard}</a></li>
            <li>Urgences : <a href="${tel(H.telUrgence)}">${H.telUrgence}</a></li>
            <li><a href="mailto:${H.email}">${H.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="bas">
        <span>© ${new Date().getFullYear()} ${H.nom} — FOGRA. Tous droits réservés.</span>
        <span><a href="admin.html">Espace administration</a></span>
      </div>
    </div>
  </footer>
  <a class="btn btn-urgence appel-flottant" href="${tel(H.telUrgence)}">${icone("tel")} Urgences</a>`;

  const haut = document.getElementById("entete");
  const bas = document.getElementById("pied");
  if (haut) haut.outerHTML = entete;
  if (bas) bas.outerHTML = pied;

  // Icônes déclarées dans les pages : <i data-ico="tel"></i>
  document.querySelectorAll("i[data-ico]").forEach((el) => {
    el.outerHTML = icone(el.dataset.ico, el.className || "icone");
  });

  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav");
  if (burger) burger.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("ouvert");
    burger.setAttribute("aria-expanded", ouvert);
  });

})();

// Petites aides partagées
window.echapper = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.dateFr = (d) => d ? new Date(d).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" }) : "";
window.STATUTS = {
  recue: "Reçue",
  en_examen: "En cours d'examen",
  entretien: "Convoqué(e) à un entretien",
  retenue: "Retenue",
  non_retenue: "Non retenue"
};
