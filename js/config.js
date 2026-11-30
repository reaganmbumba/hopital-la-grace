// Configuration du site.
// Laisser supabaseUrl vide = mode démonstration (les données restent dans le navigateur).
// Une fois le projet Supabase créé, coller ici l'URL et la clé publique (anon / publishable).
window.CONFIG = {
  supabaseUrl: "https://anawpwprqvzxgzcpqqwu.supabase.co",
  supabaseKey: "sb_publishable_hnpwDEfVVCC0BhYkxOgdwQ_E745c7rK",
  hopital: {
    nom: "Centre Hospitalier La Grâce",
    sigle: "FOGRA",
    ville: "Muanda",
    telStandard: "+243 99 08 63 995",
    telUrgence: "+243 89 83 70 663",
    email: "lagrace.pservice@live.fr",
    adresse: "Av. Apeniella n°586, Quartier Océan, Ville de Muanda, Kongo Central, RDC"
  }
};

// Photos : on utilise d'abord la copie locale (assets/img). Si elle manque,
// on charge la photo depuis l'ancien site, sinon on masque l'image proprement.
(function () {
  const ANCIEN = "https://chlagrace-fogra.com";
  const CORRESP = {
    "assets/img/logo.webp": "/images/logo.png.1440.webp",
    "assets/img/facade.webp": "/images/hopitalvert.png.1440.webp",
    "assets/img/entree.webp": "/images/droiteHopital.png.1440.webp",
    "assets/img/histoire.webp": "/images/Docteur.png.1440.webp",
    "assets/img/actualites/diabete.png": "/uploads/actualites/6affd4bb852cc_1795151035.png",
    "assets/img/actualites/paludisme.png": "/uploads/actualites/6affd5166cca2_1795151126.png",
    "assets/img/docteurs/mbonga-khoto.jpg": "/uploads/docteurs/69bad5457ccb3_1773851973.jpg",
    "assets/img/docteurs/makanzu.png": "/uploads/docteurs/6a286a336812e_1781033523.png",
    "assets/img/services/ophtalmologie.jpg": "/uploads/services/69bac60fd6bc2_1773848079.jpg",
    "assets/img/services/cardiologie.jpg": "/uploads/services/69bac6d5544ac_1773848277.jpg",
    "assets/img/services/reception.jpg": "/uploads/services/69bb538e73231_1773884302.jpg",
    "assets/img/services/administration.jpg": "/uploads/services/69bbb098d7a35_1773908120.jpg",
    "assets/img/services/urgences.png": "/uploads/services/69c0fbadba47e_1774255021.png",
    "assets/img/services/observation.jpg": "/uploads/services/69c0fcd659702_1774255318.jpg",
    "assets/img/services/hospitalisation.png": "/uploads/services/69c0fcf61262a_1774255350.png"
  };
  window.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const local = img.getAttribute("src") || "";
    const gal = local.match(/^assets\/img\/galerie\/(\d+)\.webp$/);
    const distant = CORRESP[local] || (gal && `/images/galerie/0TL_${gal[1]}.jpg.640.webp`);
    if (distant && !img.dataset.secours) { img.dataset.secours = "1"; img.src = ANCIEN + distant; return; }
    const fig = img.closest("figure"); (fig || img).remove();
  }, true);
})();
