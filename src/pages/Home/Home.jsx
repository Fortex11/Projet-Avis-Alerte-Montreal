import { useEffect, useState } from "react";
import { getAlertes } from "../../services/alertes";
import Header from "../../components/Header/Header";
import AlertCard from "../../components/AlertCard/AlertCard";
import "./Home.css";

function Home() {
  const [alertes, setAlertes] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [arrondissement, setArrondissement] = useState("");
  const [sujet, setSujet] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [loading, setLoading] = useState(true);

  const alertesFiltrees = alertes.filter((alerte) => {

  const correspondRecherche =
    alerte.titre
      .toLowerCase()
      .includes(recherche.toLowerCase());

  const correspondArrondissement =
    arrondissement === "" ||
    alerte.arrondissement === arrondissement;

  const correspondSujet =
    sujet === "" ||
    alerte.sujet === sujet;

  const correspondDateDebut =
    dateDebut === "" ||
    alerte.dateEmission >= dateDebut;

  const correspondDateFin =
    dateFin === "" ||
    alerte.dateEmission <= dateFin;

  return correspondRecherche && 
  correspondArrondissement && 
  correspondSujet && 
  correspondDateDebut && 
  correspondDateFin;
});

  useEffect(() => {

  async function chargerAlertes() {

    const data = await getAlertes();

    setAlertes(data);

    setLoading(false);
  }

  chargerAlertes();

}, []);

  function resetFiltres() {
  setRecherche("");
  setArrondissement("");
  setSujet("");
  setDateDebut("");
  setDateFin("");
}

if (loading) {
  return <p>Chargement...</p>;
}

  return (
  <div className="home-container">

    <Header />

    <h1>Avis et alertes</h1>

    <div className="filters">

      <input
        type="text"
        placeholder="Rechercher une alerte..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <select
        value={arrondissement}
        onChange={(e) => setArrondissement(e.target.value)}
      >
        <option value="">
          Tous les arrondissements
        </option>

        <option value="Verdun">Verdun</option>

        <option value="Ville-Marie">
          Ville-Marie
        </option>

        <option value="Ahuntsic-Cartierville">
          Ahuntsic-Cartierville
        </option>
      </select>

      <select
        value={sujet}
        onChange={(e) => setSujet(e.target.value)}
      >
        <option value="">
          Tous les sujets
        </option>

        <option value="Eau">Eau</option>

        <option value="Travaux">Travaux</option>

        <option value="Loisirs">Loisirs</option>
      </select>

      <input
        type="date"
        value={dateDebut}
        onChange={(e) => setDateDebut(e.target.value)}
      />

      <input
        type="date"
        value={dateFin}
        onChange={(e) => setDateFin(e.target.value)}
      />

      <button onClick={resetFiltres}>
        Réinitialiser
      </button>

    </div>

    {alertesFiltrees.map((alerte) => (
      <AlertCard
        key={alerte.id}
        alerte={alerte}
      />
    ))}

  </div>
);
}

export default Home;