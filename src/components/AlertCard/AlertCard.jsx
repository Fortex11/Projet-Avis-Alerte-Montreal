import { Link } from "react-router-dom";
import "./AlertCard.css";

function AlertCard({ alerte }) {

  return (
    <div className="alert-card">

      <Link to={`/alertes/${alerte.id}`}>
        <h2>{alerte.titre}</h2>
      </Link>

      <p className="TextResume">{alerte.resume}</p>

      <p className="Ville">{alerte.arrondissement}</p>

      <p className="DateEmission">{alerte.dateEmission}</p>

    </div>
  );
}

export default AlertCard;