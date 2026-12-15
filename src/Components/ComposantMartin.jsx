// TRAVAIL DE MARTIN


import '../Martin.css'
import { useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger);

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

  // Apparition des cartes lors du défilement
      useGSAP(() => {
        gsap.from(".CartesChiffres div", {
         scrollTrigger: ".ChiffresGaspe",
         y: 50,
         opacity: 0,
         duration: 1,
         stagger: 0.3
     });
  });

    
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

            {/* Quelques chiffres sur Gaspé */}

                <section className="ChiffresGaspe">

                  <h2>Gaspé en quelques chiffres</h2>
                  <p>Découvrez la richesse historique et naturelle de Gaspé à travers quelques chiffres marquants.</p>

                 <div className="CartesChiffres">
            <div>
                <h3>1534</h3>
                <h4>Un moment historique</h4>
                <p>Jacques Cartier érige une croix à Gaspé lors de son premier voyage d'exploration en Amérique du Nord.</p>
            </div>

            <div>
                <h3>1970</h3>
                <h4>Un patrimoine naturel</h4>
                <p>L'année de création du parc national Forillon, qui protège les paysages et la biodiversité de la région.</p>
            </div>

            <div>
                <h3>3</h3>
                <h4>Des rivières à saumon</h4>
                <p>Les rivières York, Dartmouth et Saint-Jean font de Gaspé une destination reconnue pour la pêche au saumon.</p>
                </div>
            </div>
        </section>

        {/* Les incontournables de Gaspé */}

         <section className="Incontournables">
            
            <h2>Les incontournables de Gaspé</h2>

        <div className="GalerieGaspe">
            <div>
                 <img src="images/CapBonAmi.jpg" alt="Falaises du Cap-Bon-Ami" />
                
                <h3>Cap-Bon-Ami</h3>

             <p>

                Situé dans le parc national Forillon, le Cap-Bon-Ami
                est reconnu pour ses impressionnantes falaises qui
                surplombent le golfe du Saint-Laurent. Ses sentiers
                permettent de découvrir les paysages gaspésiens
                et d'observer plusieurs espèces d'oiseaux marins.

             </p>

            </div>

          <div>
              <img src="images/Phare.jpg" alt="Phare de Cap-des-Rosiers" />

             <h3>Cap-des-Rosiers</h3>
            <p> 
                Construit en 1858, le phare de Cap-des-Rosiers est
                le plus haut phare du Canada, avec une hauteur
                d'environ 34 mètres. Il servait autrefois à guider
                les navigateurs à l'entrée du fleuve Saint-Laurent
                et représente aujourd'hui un symbole du patrimoine maritime.

            </p>

        </div>

          <div>
                <img src="images/Haldimand.jpg" alt="Plage Haldimand" />

               <h3>Plage Haldimand</h3>
              <p>

                 Située dans la baie de Gaspé, la plage Haldimand
                 est reconnue pour son sable et ses paysages côtiers.
                 Très appréciée des habitants et des visiteurs,
                 elle constitue un endroit idéal pour la baignade,
                 les promenades et l'observation des couchers de soleil.

              </p>

           </div>
        </div>
        </section>

            {/* Pied de page */}

            <footer>
                <p>Terra Nova — Gaspé, Québec</p>
            </footer>
         
      </div>
    
  );
  
}