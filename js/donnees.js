// Contenu repris du site actuel chlagrace-fogra.com
window.SERVICES = [
  { id: "urgences", details: [
    ["Notre mission", "Prendre en charge en priorité les besoins de soins immédiats, stabiliser le patient, puis l'orienter vers l'hospitalisation ou le retour à domicile."],
    ["Équipements", ["Trois lits électriques équipés de moniteurs", "Un saturomètre", "Une trousse d'urgence", "Un oxymat", "Un appareil d'ECG"]],
    ["L'équipe", "Deux infirmiers et un médecin superviseur, avec une équipe d'urgentistes, d'infirmiers et d'assistants dédiés 24h/24."],
    ["Ambulance", "Une ambulance aménagée pour les patients alités, équipée de matériel de premiers secours et de surveillance."]
  ], nom: "Urgences 24h/24", ico: "ambulance", img: "assets/img/services/urgences.webp", texte: "Un service d'urgence ouvert jour et nuit, 7 jours sur 7, avec une équipe spécialisée pour une prise en charge rapide." },
  { id: "maternite", details: [
    ["Nos prestations", ["Suivi de grossesse", "Cours de préparation à l'accouchement", "Accouchements physiologiques", "Soins post-partum"]]
  ], nom: "Maternité", ico: "bebe", texte: "Un accompagnement personnalisé de la grossesse à l'accouchement, dans des chambres confortables." },
  { id: "pediatrie", details: [
    ["Pour qui ?", "Les enfants de 0 à 16 ans."],
    ["Nos prestations", ["Consultations", "Hospitalisations", "Soins spécialisés"]],
    ["L'équipe", "Une équipe pluridisciplinaire attentive aux besoins des plus jeunes et de leurs parents."]
  ], nom: "Pédiatrie", ico: "enfant", texte: "Des soins adaptés aux enfants, avec un équipement pensé pour les plus petits." },
  { id: "chirurgie", img: "assets/img/galerie/9676.webp", details: [
    ["Spécialités", ["Chirurgie générale", "Chirurgie orthopédique", "Chirurgie viscérale", "Chirurgie ambulatoire"]],
    ["Infrastructures", "Des blocs opératoires modernes."]
  ], nom: "Chirurgie", ico: "bistouri", texte: "Chirurgie générale et spécialisée réalisée dans des blocs opératoires modernes." },
  { id: "cardiologie", details: [
    ["Nos prestations", ["Consultations spécialisées", "Échocardiographie", "Holter", "Épreuve d'effort", "Interventions chirurgicales cardiaques"]],
    ["Notre approche", "Toutes les pathologies cardiovasculaires sont prises en charge, avec une approche personnalisée pour chaque patient."]
  ], nom: "Cardiologie", ico: "coeur", img: "assets/img/services/cardiologie.webp", texte: "Diagnostic et traitement des maladies du cœur avec des outils actuels." },
  { id: "laboratoire", details: [
    ["Analyses proposées", ["Biochimie", "Hématologie", "Microbiologie", "Sérologie"]],
    ["Rapidité", "Des résultats rapides grâce à des équipements automatisés."]
  ], nom: "Laboratoire", ico: "labo", texte: "Un laboratoire d'analyses médicales complet et automatisé." },
  { id: "radiologie", details: [
    ["Équipements", ["IRM", "Scanner", "Échographie", "Mammographie", "Radiologie conventionnelle"]],
    ["L'équipe", "Des radiologues expérimentés pour l'interprétation de vos examens."]
  ], nom: "Radiologie", ico: "radio", texte: "Imagerie médicale réalisée avec des équipements de dernière génération." },
  { id: "ophtalmologie", details: [
    ["Nos prestations", ["Consultations", "Examens de la vue", "Traitements médicaux des pathologies oculaires", "Traitements chirurgicaux"]]
  ], nom: "Ophtalmologie", ico: "oeil", img: "assets/img/services/ophtalmologie.webp", texte: "Consultations et soins complets pour la santé de vos yeux." },
  { id: "hospitalisation", details: [
    ["Le service", "Admission officielle du patient pour un séjour avec traitement et suivi attentif."],
    ["L'équipe", "Un infirmier chef, un adjoint et quatre infirmiers, sous la supervision d'un médecin."],
    ["Les chambres", ["Neuf chambres avec sanitaires intégrés", "Trois lits par chambre", "Une armoire par chambre pour les affaires des patients", "Un chariot mobile pour les soins", "Une salle de cinq lits pour l'observation"]]
  ], nom: "Hospitalisation", ico: "lit", img: "assets/img/services/hospitalisation.webp", texte: "Admission, soins et suivi attentif des patients hospitalisés." },
  { id: "observation", details: [
    ["À quoi sert l'observation ?", "Surveiller un patient quelques heures, souvent moins de 24 h, sans admission complète, pour confirmer ou écarter un diagnostic ou voir comment la situation évolue (malaise, douleur thoracique, réaction allergique…)."],
    ["Où et combien de temps ?", "En salle d'urgence ou dans une unité dédiée. Le patient peut sortir rapidement si son état est stable."]
  ], nom: "Observation", ico: "observation", img: "assets/img/services/observation.webp", texte: "Surveillance de quelques heures (souvent moins de 24 h) sans hospitalisation complète." },
  { id: "reception", details: [
    ["Notre rôle", "Recevoir, orienter, informer et enregistrer les patients et visiteurs, sur le plan administratif comme médical."],
    ["Un premier soin", "La réception coordonne les échanges entre patients, familles et services médicaux : à La Grâce, l'accueil est considéré comme un premier soin."]
  ], nom: "Réception", ico: "accueil", img: "assets/img/services/reception.webp", texte: "L'accueil à l'entrée du centre oriente patients et visiteurs dès leur arrivée." },
  { id: "administration", details: [
    ["Administration (ARH)", "Supervise la gestion globale, la qualité des soins et la pérennité financière ; coordonne les volets administratif, économique, logistique, financier et ressources humaines."],
    ["Gestion des ressources humaines", ["Recrutement", "Formation et intégration", "Gestion des carrières", "Bien-être et relations sociales"]],
    ["Secrétariat", ["Agenda de l'administration et rendez-vous", "Courrier entrant et sortant", "Comptes rendus de réunions", "Archivage"]]
  ], nom: "Administration & RH", ico: "dossier", img: "assets/img/services/administration.webp", texte: "Supervise la gestion globale du centre et de son personnel." }
];

window.carteService = (s) => `
  <a class="carte carte-service lien-carte" id="${s.id}" href="service.html?id=${s.id}">
    <div class="visuel">${icone(s.ico)}${s.img ? `<img src="${s.img}" alt="${echapper(s.nom)}" loading="lazy">` : ""}</div>
    <div class="corps"><h3>${s.nom}</h3><p>${s.texte}</p><span class="plus">En savoir plus ${icone("fleche")}</span></div>
  </a>`;

window.ARTICLES = [
  { id: "diabete", titre: "Les signes du diabète à surveiller", date: "2026-06-02", img: "assets/img/actualites/diabete.png", lecture: 3,
    chapo: "Le diabète est une maladie chronique qui touche des millions de personnes. Beaucoup vivent avec sans le savoir : apprenez à reconnaître les signes.",
    sections: [
      ["Les 7 signes qui doivent alerter", ["Une soif excessive", "Des envies fréquentes d'uriner, surtout la nuit", "Une fatigue inhabituelle", "Une perte de poids inexpliquée", "Une vision floue", "Une cicatrisation lente", "Des infections fréquentes"]],
      ["Les facteurs de risque", ["Antécédents familiaux", "Surpoids", "Manque d'activité physique", "Hypertension", "Alimentation très sucrée", "Âge avancé"]],
      ["Les complications s'il n'est pas traité", ["Problèmes cardiaques", "Insuffisance rénale", "Perte de vision", "AVC", "Lésions nerveuses"]],
      ["Comment le prévenir ?", ["Une alimentation équilibrée", "Moins de boissons sucrées", "Une activité physique régulière", "Le contrôle du poids", "Pas de tabac ni d'alcool en excès", "Des bilans de santé réguliers"]],
      ["Quand consulter ?", "Rapidement, en cas de soif excessive, de fatigue constante, d'urines fréquentes, de vision floue ou de perte de poids."],
      ["Ce que propose La Grâce", "Consultations, dépistage, analyses de laboratoire, suivi des patients diabétiques et conseils nutritionnels."]
    ] },
  { id: "paludisme", titre: "Comment prévenir le paludisme ?", date: "2026-06-02", img: "assets/img/actualites/paludisme.png", lecture: 3,
    chapo: "Le paludisme reste l'une des maladies les plus fréquentes en Afrique. Voici nos conseils pour protéger toute votre famille.",
    sections: [
      ["Comment se transmet-il ?", "Par la piqûre des moustiques Anophèles, porteurs du parasite Plasmodium. Les enfants, les femmes enceintes, les personnes âgées et les personnes fragiles sont les plus exposés."],
      ["Les symptômes", ["Forte fièvre", "Frissons", "Fatigue intense", "Maux de tête", "Vomissements", "Douleurs musculaires", "Perte d'appétit"]],
      ["Les bons gestes de prévention", ["Dormir sous une moustiquaire imprégnée, sans trous", "Éliminer les eaux stagnantes autour de la maison", "Utiliser des anti-moustiques (sprays, serpentins, diffuseurs, crèmes)", "Porter des vêtements couvrants le soir", "Consulter rapidement en cas de fièvre"]],
      ["Femmes enceintes", "Suivez les consultations prénatales, prenez les traitements préventifs prescrits et dormez toujours sous moustiquaire."],
      ["Quand consulter en urgence ?", "En cas de forte fièvre, de convulsions, de difficultés à respirer, de grande faiblesse ou de vomissements fréquents."],
      ["Ce que propose La Grâce", "Consultations, tests de laboratoire, urgences 24h/24 et conseils de prévention."]
    ] }
];
window.blocDetail = ([titre, contenu]) => `<div class="bloc-detail"><h2>${titre}</h2>${Array.isArray(contenu)
  ? `<ul class="liste-coche">${contenu.map((x) => `<li>${x}</li>`).join("")}</ul>` : `<p>${contenu}</p>`}</div>`;
