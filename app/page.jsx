import Link from "next/link";
import {Arrow,ServicesMotion,HouseJourney} from "../components/HomeMotion";
import Cta from "../components/Cta";
import TerritoryMap from "../components/TerritoryMap";
import { SERVICES, PROJECTS, PHOTO_NOTE } from "../lib/data";
import styles from "./home.module.css";

// Illustrative photographs pending approved local assets.
const heroImage = "https://images.unsplash.com/photo-1576703190985-b4a7bfa1f1ae?auto=format&fit=crop&w=2000&q=85";

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.heroPhoto} style={{ backgroundImage: 'url("' + heroImage + '")' }} role="img" aria-label="Photographie illustrative d’architecture" />
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>ARTISAN COUVREUR · BORDEAUX & ALENTOURS</p>
          <h1 id="home-hero-title">Votre maison.<br /><em>Notre savoir-faire.</em></h1>
          <p className={styles.heroSub}>Couverture, rénovation et étanchéité à Bordeaux et dans les communes voisines.</p>
          <div className={styles.heroActions}>
            <Link href="/demande-de-devis" className={styles.lightButton}>Demander un devis <Arrow/></Link>
            <Link href="/prestations/urgence-toiture" className={styles.outlineButton}>Urgence toiture <Arrow/></Link>
          </div>
        </div>
        <div className={styles.heroBottom}>
          <span>DES TOITURES QUI TRAVERSENT LE TEMPS</span>
          <a href="#expertises">DÉCOUVRIR NOS EXPERTISES <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={styles.humanStrip}><div className={styles.shell}><div className={styles.humanRow}><div className={styles.portrait} aria-label="Emplacement réservé à la photographie de l’artisan"><svg viewBox="0 0 40 40" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="20" cy="13" r="6"/><path d="M7 34c0-8 5-12 13-12s13 4 13 12"/></svg></div><div><p className={styles.miniLabel}>Un interlocuteur dédié</p><h2>Votre artisan, à vos côtés.</h2><p>Un accompagnement de votre premier appel aux finitions.</p></div><Link href="/entreprise" className={styles.darkLink}>Faisons connaissance <Arrow/></Link></div></div></section>
      <section className={styles.expertise} id="expertises" aria-labelledby="home-expertise-title">
        <div className={styles.shell}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.miniLabel}>LE CHAMP DE NOS INTERVENTIONS</p>
              <h2 id="home-expertise-title">Nos expertises.</h2>
            </div>
            <Link href="/prestations" className={styles.headerLink}>Toutes les prestations <Arrow/></Link>
          </div>
          <ServicesMotion services={SERVICES}/><p className={styles.serviceNote}>Chaque toiture est différente. Nous adaptons les interventions à l’état de l’existant.</p>
        </div>
      </section>

      <HouseJourney image={heroImage}/>

      <section className={styles.craft} aria-labelledby="craft-heading">
        <div className={styles.craftPhoto} role="img" aria-label="Architecture et détails de toiture" />
        <div className={styles.craftCopy}>
          <span className={styles.craftEyebrow}>LE GESTE & LA MATIÈRE</span>
          <h2 id="craft-heading">Des toitures<br />qui traversent<br /><em>le temps.</em></h2>
          <p>Un chantier réussi se reconnaît dans le soin apporté aux détails. De l’étude des besoins aux finitions, nous recherchons la solution adaptée à chaque habitation.</p>
          <Link href="/entreprise" className={styles.darkLink}>Découvrir notre approche <Arrow/></Link>
        </div>
      </section>

      <section className={styles.projects} aria-labelledby="projects-heading">
        <div className={styles.shell}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.miniLabel}>L’ATTENTION PORTÉE AUX DÉTAILS</p>
              <h2 id="projects-heading">Inspirations & savoir-faire.</h2>
            </div>
            <Link href="/realisations" className={styles.headerLink}>Voir la galerie <Arrow/></Link>
          </div>
          <div className={styles.projectGrid}>
            {PROJECTS.slice(0, 3).map((project, i) => (
              <Link href="/realisations" className={styles.projectCard} key={project.slug}>
                <div className={styles.projectPhoto} style={{ backgroundImage: 'url("' + project.image + '")' }} aria-hidden="true">
                  
                </div>
                <span className={styles.projectMeta}>{project.category} · {project.city}</span>
                <span className={styles.projectBottom}><strong>{project.name}</strong><Arrow/></span>
              </Link>
            ))}
          </div>
          <p className={styles.photoNote}>{PHOTO_NOTE}</p>
        </div>
      </section>

      <section className={styles.territory} aria-labelledby="territory-heading">
        <div className={styles.shell + " " + styles.territoryGrid}>
          <div className={styles.territoryCopy}>
            <p className={styles.miniLabel}>PROXIMITÉ</p>
            <h2 id="territory-heading">Nos racines,<br /><em>Bordeaux et ses alentours.</em></h2>
            <p>Basés dans la métropole bordelaise, nous intervenons auprès des particuliers pour leurs projets de couverture et de rénovation.</p>
            <Link href="/zones-intervention" className={styles.darkLink}>Nos zones d’intervention <Arrow/></Link>
          </div>
          <div className={styles.realMap}><TerritoryMap/></div>
        </div>
      </section>

      <section className={styles.faqSection} id="questions"><div className={styles.shell}><p className={styles.miniLabel}>Vos questions</p><h2>Parlons simplement.</h2>{[["Comment obtenir un devis ?","Décrivez votre besoin. Une visite pourra être organisée pour évaluer les travaux nécessaires."],["Intervenez-vous pour des fuites ?","Précisez le problème et son urgence. L’artisan vous confirmera sa disponibilité."],["Comment savoir si ma toiture nécessite une rénovation ?","Des infiltrations ou des tuiles abîmées peuvent justifier un diagnostic professionnel. Ne montez pas sur le toit."],["Intervenez-vous dans ma commune ?","Indiquez votre commune afin de confirmer la prise en charge."]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<Link href="/contact" className={styles.darkLink}>Poser une question <Arrow/></Link></div></section><Cta title="Une question ?" description="Parlons de votre projet." />
    </>
  );
}
