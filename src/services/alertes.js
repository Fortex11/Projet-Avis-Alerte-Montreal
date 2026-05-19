const MOCK_ALERTES = [
  {
    id: "1",
    titre: "Avis d'ébullition d'eau",
    arrondissement: "Verdun",
    sujet: "Eau",
    dateEmission: "2026-04-15",
    resume: "Un avis d'ébullition est en vigueur dans certains secteurs.",
    description:
      "Les citoyens doivent faire bouillir leur eau pendant au moins une minute avant consommation."
  },

  {
    id: "2",
    titre: "Travaux sur la rue Wellington",
    arrondissement: "Verdun",
    sujet: "Travaux",
    dateEmission: "2026-04-10",
    resume: "Des travaux entraîneront des fermetures partielles.",
    description:
      "La circulation sera réduite pendant les travaux de réfection."
  },

  {
    id: "3",
    titre: "Piscine municipale fermée",
    arrondissement: "Ville-Marie",
    sujet: "Loisirs",
    dateEmission: "2026-04-09",
    resume: "La piscine sera temporairement inaccessible.",
    description:
      "La fermeture est causée par des travaux d'entretien."
  },

  {
    id: "4",
    titre: "Interruption du service d'eau",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Eau",
    dateEmission: "2026-04-12",
    resume: "Une coupure d'eau est prévue cette nuit.",
    description:
      "Les résidents sont invités à prévoir une réserve d'eau."
  },

  {
    id: "5",
    titre: "Travaux sur l'avenue Papineau",
    arrondissement: "Plateau-Mont-Royal",
    sujet: "Travaux",
    dateEmission: "2026-04-08",
    resume: "Des ralentissements sont à prévoir.",
    description:
      "Des travaux de pavage auront lieu pendant deux semaines."
  },

  {
    id: "6",
    titre: "Centre sportif fermé",
    arrondissement: "Saint-Laurent",
    sujet: "Loisirs",
    dateEmission: "2026-04-11",
    resume: "Le centre sportif sera fermé samedi.",
    description:
      "La fermeture est liée à une maintenance du bâtiment."
  },

  {
    id: "7",
    titre: "Qualité de l'eau surveillée",
    arrondissement: "Verdun",
    sujet: "Eau",
    dateEmission: "2026-04-05",
    resume: "Des analyses supplémentaires sont en cours.",
    description:
      "La Ville effectue des vérifications préventives."
  },

  {
    id: "8",
    titre: "Travaux de nuit",
    arrondissement: "Ville-Marie",
    sujet: "Travaux",
    dateEmission: "2026-04-14",
    resume: "Des travaux auront lieu durant la nuit.",
    description:
      "Du bruit pourrait être entendu entre 22h et 5h."
  },

  {
    id: "9",
    titre: "Aréna fermé exceptionnellement",
    arrondissement: "Saint-Laurent",
    sujet: "Loisirs",
    dateEmission: "2026-04-03",
    resume: "L'aréna sera inaccessible vendredi.",
    description:
      "Une inspection de sécurité doit être effectuée."
  },

  {
    id: "10",
    titre: "Réparation d'aqueduc",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Eau",
    dateEmission: "2026-04-16",
    resume: "Des travaux d'urgence sont nécessaires.",
    description:
      "Les équipes interviennent pour réparer une fuite."
  },

  {
    id: "11",
    titre: "Travaux près du métro",
    arrondissement: "Plateau-Mont-Royal",
    sujet: "Travaux",
    dateEmission: "2026-04-01",
    resume: "Des détours seront mis en place.",
    description:
      "Les piétons devront utiliser les chemins alternatifs."
  },

  {
    id: "12",
    titre: "Parc fermé pour entretien",
    arrondissement: "Verdun",
    sujet: "Loisirs",
    dateEmission: "2026-04-07",
    resume: "Le parc sera inaccessible temporairement.",
    description:
      "Des travaux d'entretien paysager sont prévus."
  },

  {
    id: "13",
    titre: "Avis préventif concernant l'eau",
    arrondissement: "Ville-Marie",
    sujet: "Eau",
    dateEmission: "2026-04-13",
    resume: "Un avis préventif a été émis.",
    description:
      "La population est invitée à surveiller les mises à jour."
  },

  {
    id: "14",
    titre: "Réfection des trottoirs",
    arrondissement: "Saint-Laurent",
    sujet: "Travaux",
    dateEmission: "2026-04-02",
    resume: "Des travaux toucheront plusieurs rues.",
    description:
      "Les trottoirs seront rénovés durant le mois."
  },

  {
    id: "15",
    titre: "Bibliothèque fermée dimanche",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Loisirs",
    dateEmission: "2026-04-06",
    resume: "La bibliothèque sera fermée exceptionnellement.",
    description:
      "Une mise à jour informatique est prévue."
  },

  {
    id: "16",
    titre: "Inspection du réseau d'eau",
    arrondissement: "Plateau-Mont-Royal",
    sujet: "Eau",
    dateEmission: "2026-04-18",
    resume: "Des inspections auront lieu cette semaine.",
    description:
      "Les équipes vérifieront le réseau souterrain."
  },

  {
    id: "17",
    titre: "Travaux de signalisation",
    arrondissement: "Ville-Marie",
    sujet: "Travaux",
    dateEmission: "2026-04-04",
    resume: "Des feux de circulation seront remplacés.",
    description:
      "Des ralentissements sont possibles aux intersections."
  },

  {
    id: "18",
    titre: "Terrain sportif inaccessible",
    arrondissement: "Verdun",
    sujet: "Loisirs",
    dateEmission: "2026-04-17",
    resume: "Le terrain sera fermé pendant quelques jours.",
    description:
      "Des réparations doivent être effectuées."
  },

  {
    id: "19",
    titre: "Analyse de l'eau potable",
    arrondissement: "Saint-Laurent",
    sujet: "Eau",
    dateEmission: "2026-04-19",
    resume: "Des tests de qualité sont en cours.",
    description:
      "La Ville assure un suivi préventif du réseau."
  },

  {
    id: "20",
    titre: "Travaux routiers majeurs",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Travaux",
    dateEmission: "2026-04-20",
    resume: "Plusieurs rues seront partiellement fermées.",
    description:
      "Les automobilistes doivent prévoir des détours."
  }
];

export async function getAlertes() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_ALERTES;
}

export async function getAlerteById(id) {
  const alertes = await getAlertes();

  return alertes.find((alerte) => alerte.id === id);
}