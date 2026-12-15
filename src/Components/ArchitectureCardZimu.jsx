import { useState } from "react";

export default function ArchitectureCardZimu(props) {

  const [ouvert, setOuvert] = useState(false);

  function Clicked() {
    setOuvert((prev) => !prev);
  }

  return (
    <div className="zimu-architecture-card">

      <button
        className="zimu-architecture-button"
        onClick={Clicked}
      >
        {!ouvert && "En savoir plus"}
        {ouvert && "Fermer"}
      </button>

      {ouvert && (
        <p className="zimu-architecture-description">
          {props.description}
        </p>
      )}

    </div>
  );
}