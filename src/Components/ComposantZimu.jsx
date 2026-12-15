import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FoodCardZimu from "./FoodCardZimu.jsx";
import ArchitectureCardZimu from "./ArchitectureCardZimu.jsx";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ComposantZimu() {

  // liste des animations
  const histoireRef = useRef();
  const riverRef = useRef();
  const boatRef = useRef();
  const architectureRef = useRef();
  const foodRef = useRef();
  const modernRef = useRef();

  useGSAP(() => {

    //apparition de l'histoire
    gsap.from(histoireRef.current, {
      y: 55,
      duration: 1.5,
      scrollTrigger: {
        trigger: histoireRef.current,
        start: "top 85%"
      }
    });

    //apparition de l'architecture
    gsap.from(architectureRef.current, {
      y: 55,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: architectureRef.current,
        start: "top 85%"
      }
    });

    //bateau (Il faut recharger la page pour que l'animation adapte au nouveau taille d'écran.)
    if (window.innerWidth > 768) {

    // Animation pour ordinateur
    gsap.fromTo(
     boatRef.current, {x: -200}, {
      x: window.innerWidth,
      ease: "none",
      scrollTrigger: {
        trigger: riverRef.current,
        start: "top bottom",
        end: "+=2500",
        scrub: 1
      }
    }
   );

   } else {

   // Animation pour mobile
   gsap.fromTo(
    boatRef.current, {x: -100}, {
      x: window.innerWidth,
      ease: "none",
      scrollTrigger: {
        trigger: riverRef.current,
        start: "top bottom",
        end: "+=2500",
        scrub: 1
       }
     }
   );

   }

    //apparition de la gastronomie
    gsap.from(foodRef.current, {
      y: 55,
      duration: 1.5,
      scrollTrigger: {
        trigger: foodRef.current,
        start: "top 85%"
      }
    });

    //apparition de la ville moderne
    gsap.from(modernRef.current, {
      y: 55,
      duration: 1.5,
      scrollTrigger: {
        trigger: modernRef.current,
        start: "top 85%"
      }
    });

  }, );

  return (
    <main className="zimu-page">

      {/* Introduction */}

      <section className="zimu-hero">

        <a className="zimu-home" href="./index.html">
          Retour à l'accueil
        </a>

        <div>

          <p className="zimu-eyebrow">
            Un monde, mille histoires
          </p>

          <h1>
            Un voyage à travers
            <span>Tianjin</span>
          </h1>

          <p className="zimu-chinese">天津</p>

          <p className="zimu-description">
            Des bâtiments européens, des traditions chinoises,
            un grand fleuve et beaucoup de bonnes choses à manger.
            Partons à la découverte de Tianjin !
          </p>

        </div>

      </section>

      {/* Histoire */}

      <section className="zimu-history" id="zimu-history">

        <div ref={histoireRef}>

          <p className="zimu-chapter">
            LES ORIGINES
          </p>

          <h2 className="zimu-year">1404</h2>

          <div className="zimu-big-emoji">🏯</div>

          <h2>Il était une fois Tianjin...</h2>

          <p className="zimu-description">
            En 1404, sous la dynastie Ming, Tianjin devient
            une importante garnison militaire.
            Sa position stratégique favorise son développement
            et ses échanges commerciaux.
          </p>

          <p className="zimu-note">
            Le nom Tianjin signifie « gué céleste ».
          </p>

        </div>

      </section>

      {/* fleuve */}

      <section className="zimu-river" ref={riverRef}>

        <p className="zimu-chapter">
          AU FIL DE L'EAU
        </p>

        <h2>Le fleuve Haihe</h2>

        <p className="zimu-description">
          Le Haihe traverse Tianjin et relie la ville à la mer.
          Depuis des siècles, il joue un rôle important dans
          le transport et le commerce.
        </p>

        <div className="zimu-river-container">

          <img
           className="zimu-river-image"
           src="images/haihe_tianjin.webp"
          alt="Le fleuve Haihe"
          />

          <div className="zimu-boat" ref={boatRef}>
           <img
           className="zimu-boat-image"
           src="images/bateau1.png"
           alt="Bateau"
           />

           <img
           className="zimu-boat-reflection"
           src="images/bateau1.png"
           alt="relfection"
           />
          </div>

        </div>

      </section>

      {/* Architecture */}

      <section className="zimu-architecture">

        <div ref={architectureRef}>

          <p className="zimu-chapter">
            ENTRE DEUX MONDES
          </p>

          <h2>Une ville, plusieurs cultures</h2>

          <p className="zimu-description">
            Tianjin possède un mélange surprenant
            d'architectures chinoises et européennes.
          </p>

          <div className="zimu-buildings">

            <div>

              <img className="udado"
              src="images/udadao.jpg"/>

              <h3>Les Cinq Grands Boulevards</h3>

              <p>
                Un quartier connu pour ses bâtiments historiques de style européen. <br/>Zimu a passé les premiers années de sa vie ici.
              </p>

              <ArchitectureCardZimu
               description="Wudadao est l'un des quartiers historiques les plus emblématiques de Tianjin. Son histoire est étroitement liée à la présence des puissances étrangères en Chine au début du XXe siècle. Après l'ouverture de Tianjin au commerce international en 1860, plusieurs pays occidentaux y établissent des concessions. Le quartier se développe principalement dans l'ancienne concession britannique, françaises, italiennes et allemandes, où de nombreuses villas et demeures prestigieuses sont construites dans les années 1920 et 1930."
               />

            </div>

            <div>

              <img className="italien"
              src="images/tianjin italien.jpeg"/>

              <h3>Quartier italien</h3>

              <p>
                Des rues et des bâtiments qui rappellent l'architecture italienne.
              </p>

              <ArchitectureCardZimu
               description="Le quartier italien de Tianjin, également appelé « Italian Style Town », trouve ses origines en 1902, lorsque l'Italie obtient une concession territoriale dans la ville, à la suite de l'ouverture forcée de Tianjin aux puissances étrangères. Pendant plusieurs décennies, ce quartier devient un centre de vie italienne en Chine, avec ses villas élégantes, ses bâtiments administratifs, ses églises et ses places inspirées des villes européennes."
               />

            </div>

            <div>

              <img className="zimu-antique"
              src="images/vieux tianjin.jpg"/>

              <h3>Quartier de culture antique</h3>

              <p>
                Une rue consacrée aux traditions, à l'artisanat et à la culture chinoise.
              </p>

              <ArchitectureCardZimu
               description="Avec ses bâtiments d'architecture classique, ses portes sculptées, ses lanternes rouges, ses temples et ses nombreuses boutiques artisanales, cette rue témoigne du riche patrimoine culturel de la ville. Autour du célèbre temple Tianhou, on découvre un univers de traditions, de gastronomie locale et d'artisanat chinois, offrant une véritable immersion dans la culture populaire chinoise."
               />

            </div>

          </div>

        </div>

      </section>

      {/* cuisine */}

      <section className="zimu-food">

        <div ref={foodRef}>

          <p className="zimu-chapter">
            À TABLE !
          </p>

          <h2>Les saveurs de Tianjin</h2>

          <p className="zimu-description">
            Une visite de Tianjin ne serait pas complète sans découvrir ses spécialités culinaires.
          </p>

          <div className="zimu-food-list">

            <FoodCardZimu
             image="images/gobuli.jpg"
             name="Goubuli"
             chinese="狗不理"
             description="Créés en 1858 à Tianjin, les Goubuli sont de célèbres petits pains farcis et cuits à la vapeur. 
             Leur pâte moelleuse renferme traditionnellement une garniture de viande de porc juteuse et savoureuse. 
             Reconnaissables à leurs nombreux plis réalisés à la main, ils représentent aujourd'hui l'un des symboles culinaires 
             les plus emblématiques de la ville."
            />

            <FoodCardZimu
              image="images/guozi.jpg"
              name="Jianbing Guozi"
              chinese="煎饼果子"
              description="Le Jianbing Guozi est une spécialité incontournable des rues de Tianjin, particulièrement appréciée au 
              petit-déjeuner. Cette fine crêpe salée est préparée à partir de farine de haricots mungo, puis garnie d'œuf, de sauce, 
              d'oignons verts et d'une pâte frite croustillante. Son mélange de textures et de saveurs en fait un véritable 
              classique de la cuisine de rue locale."
            />

            <FoodCardZimu
              image="images/mahua.png"
              name="Mahua"
              chinese="麻花"
              description="Le Mahua est une pâtisserie traditionnelle chinoise reconnaissable à sa forme torsadée et à sa couleur dorée. 
              Frit jusqu'à devenir croustillant, il offre une saveur légèrement sucrée. Tianjin est particulièrement célèbre pour 
              ses Mahua de la 18e Rue, dont la recette est devenue une véritable spécialité locale. 
              Ils sont également très populaires comme souvenirs gourmands auprès des visiteurs."
            />

          </div>

        </div>

      </section>

      {/* moderne */}

      <section className="zimu-modern">

        <div ref={modernRef}>

          <p className="zimu-chapter">
            VERS LE FUTUR
          </p>

          <h2>Une ville en mouvement</h2>

          <p className="zimu-description">
            Aujourd'hui, Tianjin est une grande métropole
            industrielle et portuaire. Voici le centre-ville de Tianjin.
            Vous pouvez explorez cette image avec le scroll bar en bas de l'image!
          </p>

        </div>

  <div className="zimu-panorama">
    <img
      src="images/tianjin large.jpg"
      alt="Panorama Tianjin"
    />
  </div>

      </section>

      {/* Conclusion */}

      <section className="zimu-ending">

        <div>

          <div className="zimu-big-emoji">🎡</div>

          <h2>再见，天津！</h2>

          <h3>Au revoir, Tianjin !</h3>

          <p className="zimu-description">
            Entre histoire, architecture, gastronomie et modernité,
            Tianjin est une ville pleine de surprises.
          </p>

          <a className="zimu-button" href="./index.html">
            Retour à l'accueil
          </a>

        </div>

      </section>

      <footer className="zimu-footer">
        Une partie de Terra Nova réalisée par Zimu.
      </footer>

    </main>
  );
}