import '../Martin.css'
import { useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP);

export default function ComposantMartin() {


  // Catégorie sélectionnée
  const [categorie, setCategorie] = useState("Nature");


  // Animation du titre à l'ouverture de la page
      useGSAP(() => {
        gsap.from(".HeroGaspe h1", {
          y: -50,
          opacity: 0,
          duration: 1
     });
  });


  // Animation lors du changement de catégorie
      useGSAP(() => {
        gsap.fromTo(".ContenuGaspe",
         { opacity: 0 },
         { opacity: 1, duration: 0.5 }
    );
  }, [categorie]);

    
  return (
      
    <div>
         
        {/* Header */}

          <header className="HeaderGaspe">
              <a href="index.html">← Accueil</a>
              <h2>Terra Nova</h2>
          </header>

          {/* Bannière Gaspé */}

          <section className="HeroGaspe">
              <h1>Gaspé</h1>
              <p>Là où la terre rencontre la mer.</p>
          </section>

          {/* Section interactive */}

          <section className="DecouverteGaspe">
            <h2>Découvrez Gaspé</h2>

            <div className="Categories">

                <button onClick={() => setCategorie("Nature")}>
                  Nature
                </button>

                <button onClick={() => setCategorie("Histoire")}>
                   Histoire
                </button>

               <button onClick={() => setCategorie("Activités")}>
                  Activités
              </button>

            </div>

            {/* Contenu de la catégorie sélectionnée */}

              <div className="ContenuGaspe">

                {categorie === "Nature" && (
                  <img src="images/ParcForillon.jpg" alt="Parc Forillon" />
            )}

                {categorie === "Histoire" && (
                   <img src="images/BerceauCanada.jpg" alt="Site historique de Gaspé" />
             )}

                {categorie === "Activités" && (
                  <img src="images/Baleine.jpg" alt="Observation des baleines" />
             )}

            <h3>{categorie}</h3>

                               {/* Description des catégories */}
                {categorie === "Nature" && (
                  <div>
                    <h3>Le parc national Forillon</h3>
                    <p>
                        Créé en 1970, le parc national Forillon est reconnu
                         pour ses falaises, ses montagnes et ses paysages
                         maritimes. On peut y pratiquer la randonnée et
                         observer des phoques, des oiseaux et des ours noirs.
                       </p>
                   </div>
                )}

                {categorie === "Histoire" && (
                    <div>
                        <h3>Gaspé, berceau du Canada</h3>
                        <p>
                            En 1534, Jacques Cartier érige une croix à Gaspé.
                            La région possède également une riche histoire
                            autochtone, notamment celle de la nation mi'gmaq,
                            présente bien avant l'arrivée des Européens.
                        </p>
                    </div>
                )}

                {categorie === "Activités" && (
                    <div>
                        <h3>Une aventure maritime</h3>
                        <p>
                            Gaspé offre plusieurs activités en plein air,
                            comme le kayak, la pêche et les excursions en mer.
                            Durant l'été, il est possible d'observer différentes
                            espèces de baleines dans les eaux de la région.
                        </p>
                    </div>
                )}

            </div>
        </section>

            {/* Pied de page */}

            <footer>
                <p>Terra Nova — Gaspé, Québec</p>
            </footer>
         
      </div>
    
  );
  
}