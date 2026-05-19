import "./Header.css";
function Header() {
  return (
    <header>
      <h1>Ville de Montréal</h1>

      <button
        onClick={() =>
          alert("Fonctionnalité non disponible")
        }
      >
        Mon Compte
      </button>
    </header>
  );
}

export default Header;