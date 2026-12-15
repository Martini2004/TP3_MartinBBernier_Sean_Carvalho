import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FoodCardZimu from "./FoodCardZimu.jsx";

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

    //bateau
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
            CHAPITRE 01 — LES ORIGINES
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
          CHAPITRE 02 — AU FIL DE L'EAU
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
            CHAPITRE 03 — ENTRE DEUX MONDES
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

              <h3>Five Great Avenues</h3>

              <p>
                Un quartier connu pour ses bâtiments
                historiques de style européen. <br/>Zimu a passé les premiers années de sa vie ici.
              </p>

            </div>

            <div>

              <img className="italien"
              src="images/tianjin italien.jpeg"/>

              <h3>Italian Style Town</h3>

              <p>
                Des rues et des bâtiments qui rappellent
                l'architecture italienne.
              </p>

            </div>

            <div>

              <img className="zimu-antique"
              src="images/vieux tianjin.jpg"/>

              <h3>Ancient Culture Street</h3>

              <p>
                Une rue consacrée aux traditions,
                à l'artisanat et à la culture chinoise.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* cuisine */}

      <section className="zimu-food">

        <div ref={foodRef}>

          <p className="zimu-chapter">
            CHAPITRE 04 — À TABLE !
          </p>

          <h2>Les saveurs de Tianjin</h2>

          <p className="zimu-description">
            Une visite de Tianjin ne serait pas complète
            sans découvrir ses spécialités culinaires.
          </p>

          <div className="zimu-food-list">

            <FoodCardZimu
             image="images/gobuli.jpg"
             name="Goubuli"
             chinese="狗不理"
             description="Des brioches farcies."
            />

            <FoodCardZimu
              image="images/guozi.jpg"
              name="Jianbing Guozi"
              chinese="煎饼果子"
              description="Une crêpe salée garnie, très populaire au petit-déjeuner."
            />

            <FoodCardZimu
              image="images/mahua.png"
              name="Mahua"
              chinese="麻花"
              description="Une spécialité de pâte torsadée et frite, à la texture croustillante."
            />

          </div>

        </div>

      </section>

      {/* moderne */}

      <section className="zimu-modern">

        <div ref={modernRef}>

          <p className="zimu-chapter">
            CHAPITRE 05 — VERS LE FUTUR
          </p>

          <div className="zimu-big-emoji">🏙️</div>

          <h2>Une ville en mouvement</h2>

          <p className="zimu-description">
            Aujourd'hui, Tianjin est une grande métropole
            industrielle et portuaire. Le quartier de Binhai
            représente une partie de son développement moderne.
          </p>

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