import { useState } from "react";

export default function FoodCardZimu(props) {

  // État description
  const [ouvert, setOuvert] = useState(false);

  // Afficher ou masquer la description
  function cliquer() {
    setOuvert((prev) => !prev);
  }

  return (
    <div className="zimu-food-item">

      <button className="zimu-food-button" onClick={cliquer}>
        
        <span className="zimu-food-emoji">
          {props.emoji}
        </span>

        <strong>
          {props.name}
        </strong>

        <span className="zimu-food-chinese">
          {props.chinese}
        </span>

        <span className="zimu-food-hint">

          {!ouvert && "Découvrir"}

          {ouvert && "Fermer"}

        </span>

      </button>

      {ouvert && (
        <p className="zimu-food-description">
          {props.description}
        </p>
      )}

    </div>
  );
}
