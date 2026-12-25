// TOUT LE CONTENU DE L'INVITATION EST ICI.
// Pour un nouveau client : changez les textes entre guillemets, puis les photos
// du dossier « images ». Tout est fictif : commune, noms, lieu et numéros.
window.INVITATION = {
  // true = affiche les notes de démonstration. Mettez false pour un vrai client.
  demo: true,

  // Date et heures (heure de Ouagadougou = GMT)
  debut: "2027-05-15T08:30:00Z",
  fin: "2027-05-15T13:00:00Z",
  reponseAvant: "avant le samedi 8 mai",

  nom: "Clarisse Ilboudo",
  fonction: "maire de Laafitenga",
  type: "Cérémonie d'installation",
  // Sert dans les messages : « Je confirme ma présence à … »
  evenement: "la cérémonie d'installation de la maire de Laafitenga",
  ville: "Laafitenga",
  mairie: "Commune de Laafitenga",

  titreMot: "La salle est ouverte à tous",
  mot: "Le conseil municipal a fait son choix. Samedi 15 mai, Clarisse Ilboudo prend ses fonctions devant vous, portes ouvertes et micro allumé. Venez en voisin, et venez avec une question.",
  organisateur: "Le secrétariat général de la mairie",

  // Les idées que l'invité peut toucher : sept au plus. Vide [] = la partie disparaît.
  question: {
    titre: "Vous commenceriez par quoi ?",
    texte: "Touchez votre priorité. Elle part avec votre réponse, et la maire en parlera au micro.",
    choix: ["L'eau", "Les écoles", "Les routes", "La santé", "Le marché"]
  },

  // recherche : ce que Google Maps doit chercher. Vide = pas de bouton Itinéraire.
  // contact : la personne qui guide les invités. Demandez-lui son accord, son
  //   numéro sera visible par tous. Effacez la ligne s'il n'y a personne.
  programme: [
    { heure: "8 h 30", titre: "L'accueil", lieu: "Cour de la mairie", detail: "Café et zoom-koom. On vous conduit à votre place.",
      recherche: "Ziniaré, Burkina Faso",
      contact: { nom: "Rasmané", accueil: "vous attend au portail", numero: "+226 00 00 00 71" } },
    { heure: "9 h", titre: "La séance", lieu: "Salle du conseil", detail: "Lecture du procès-verbal, signature, puis remise de l'écharpe." },
    { heure: "10 h 30", titre: "Le micro est à vous", lieu: "Salle du conseil", detail: "La maire répond aux priorités que vous avez choisies." },
    { heure: "11 h 30", titre: "Le verre de l'amitié", lieu: "Sous les karités", detail: "Un repas simple, préparé par les femmes du marché.",
      contact: { nom: "Sylvie", accueil: "s'occupe des tables", numero: "+226 00 00 00 72" } }
  ],

  pratique: [
    { titre: "Arrivée", texte: "Soyez assis à 8 h 45. Ensuite, les places libres sont données." },
    { titre: "Tenue", texte: "Tenue de ville ou faso dan fani, sans couleur ni signe de parti." },
    { titre: "Téléphone", texte: "En silencieux pendant la séance. Les photos sont permises." },
    { titre: "Accès", texte: "Une rampe se trouve à droite de l'entrée. Appelez Rasmané si vous avez besoin d'aide." }
  ],

  // Portrait sur fond transparent (webp), et photo de salle. Vide = pas de photo.
  photos: { accueil: "images/maire.webp", salle: "images/salle.webp" },
  descriptions: { accueil: "Clarisse Ilboudo, veste bleu marine, bras croisés, souriante", salle: "Dans une salle pleine, une femme lève la main" },

  lieu: {
    nom: "Mairie de Laafitenga",
    adresse: "Avenue de la Concorde, en face du lycée",
    repere: "Grand portail blanc. Les motos se garent à gauche, les voitures dans la cour du lycée.",
    recherche: "Ziniaré, Burkina Faso"
  },

  // Numéro WhatsApp qui reçoit les réponses, sans + ni espace : "22670123456".
  // Vide = WhatsApp demande à qui envoyer (pratique pour la démonstration).
  whatsapp: "",

  // Votre signature en bas de page (nom ou agence). Vide = ligne masquée.
  signature: { texte: "", whatsapp: "" },

  // LISTE EN LIGNE (voir liste-en-ligne/GUIDE.txt). Vides = démonstration.
  listeEnLigne: "",
  tableau: "",

  // Code de la liste de démonstration : ce n'est pas une vraie protection.
  codeListe: "1234"
};
