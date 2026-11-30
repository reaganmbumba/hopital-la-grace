// Contenu repris du site actuel chlagrace-fogra.com
window.SERVICES = [
  { id: "urgences", nom: "Urgences 24h/24", ico: "ambulance", img: "assets/img/services/urgences.png", texte: "Un service d'urgence ouvert jour et nuit, 7 jours sur 7, avec une équipe spécialisée pour une prise en charge rapide." },
  { id: "maternite", nom: "Maternité", ico: "bebe", texte: "Un accompagnement personnalisé de la grossesse à l'accouchement, dans des chambres confortables." },
  { id: "pediatrie", nom: "Pédiatrie", ico: "enfant", texte: "Des soins adaptés aux enfants, avec un équipement pensé pour les plus petits." },
  { id: "chirurgie", nom: "Chirurgie", ico: "bistouri", texte: "Chirurgie générale et spécialisée réalisée dans des blocs opératoires modernes." },
  { id: "cardiologie", nom: "Cardiologie", ico: "coeur", img: "assets/img/services/cardiologie.jpg", texte: "Diagnostic et traitement des maladies du cœur avec des outils actuels." },
  { id: "laboratoire", nom: "Laboratoire", ico: "labo", texte: "Un laboratoire d'analyses médicales complet et automatisé." },
  { id: "radiologie", nom: "Radiologie", ico: "radio", texte: "Imagerie médicale réalisée avec des équipements de dernière génération." },
  { id: "ophtalmologie", nom: "Ophtalmologie", ico: "oeil", img: "assets/img/services/ophtalmologie.jpg", texte: "Consultations et soins complets pour la santé de vos yeux." },
  { id: "hospitalisation", nom: "Hospitalisation", ico: "lit", img: "assets/img/services/hospitalisation.png", texte: "Admission, soins et suivi attentif des patients hospitalisés." },
  { id: "observation", nom: "Observation", ico: "observation", img: "assets/img/services/observation.jpg", texte: "Surveillance de quelques heures (souvent moins de 24 h) sans hospitalisation complète." },
  { id: "reception", nom: "Réception", ico: "accueil", img: "assets/img/services/reception.jpg", texte: "L'accueil à l'entrée du centre oriente patients et visiteurs dès leur arrivée." },
  { id: "administration", nom: "Administration & RH", ico: "dossier", img: "assets/img/services/administration.jpg", texte: "Supervise la gestion globale du centre et de son personnel." }
];

window.carteService = (s) => `
  <article class="carte carte-service" id="${s.id}">
    <div class="visuel">${icone(s.ico)}${s.img ? `<img src="${s.img}" alt="${echapper(s.nom)}" loading="lazy">` : ""}</div>
    <div class="corps"><h3>${s.nom}</h3><p>${s.texte}</p></div>
  </article>`;
