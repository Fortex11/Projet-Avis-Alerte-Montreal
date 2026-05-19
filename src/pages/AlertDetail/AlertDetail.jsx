import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getAlerteById } from "../../services/alertes";
import Header from "../../components/Header/Header";

function AlertDetail() {
  const { id } = useParams();

  const [alerte, setAlerte] = useState(null);

  useEffect(() => {
    async function chargerAlerte() {
      const data = await getAlerteById(id);
      setAlerte(data);
    }

    chargerAlerte();
  }, [id]);

  if (!alerte) {
    return <p>Chargement...</p>;
  }

  return (
    <div>
        <Header />
        
      <Link to="/">Retour</Link>

      <h1>{alerte.titre}</h1>

      <p>
        <strong>Arrondissement :</strong> {alerte.arrondissement}
      </p>

      <p>
        <strong>Sujet :</strong> {alerte.sujet}
      </p>

      <p>
        <strong>Date :</strong> {alerte.dateEmission}
      </p>

      <p>{alerte.description}</p>
    </div>
  );
}

export default AlertDetail;