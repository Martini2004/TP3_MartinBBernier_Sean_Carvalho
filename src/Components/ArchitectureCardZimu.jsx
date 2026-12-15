import { useState } from "react";

export default function ArchitectureCardZimu(props) {

  const [opened, setOpened] = useState(false);

  function handleClick() {
    setOpened((prev) => !prev);
  }

  return (
    <div className="zimu-architecture-card">

      <button
        className="zimu-architecture-button"
        onClick={handleClick}
      >
        {!opened && "En savoir plus"}
        {opened && "Fermer"}
      </button>

      {opened && (
        <p className="zimu-architecture-description">
          {props.description}
        </p>
      )}

    </div>
  );
}