import Link from "next/link";
import {Arrow,ServicesMotion,HouseJourney} from "../components/HomeMotion";
import Cta from "../components/Cta";
import TerritoryMap from "../components/TerritoryMap";
import { SERVICES } from "../lib/data";
import {publicPortfolio} from "../lib/media-server";
import { PhotoSlot, Portfolio, ScrollComposition } from "../components/EditorialMotion";
import styles from "./home.module.css";

// Illustrative photographs pending approved local assets.
export const dynamic="force-dynamic";

export default async function Home() {
  const {portrait:PORTRAIT,house:HOUSE,hero:HERO,craft:CRAFT,projects}=await publicPortfolio();
  const heroImage=HERO.src||"/images/editorial/couverture.webp";
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.heroPhoto} style={{ backgroundImage: 'url("' + heroImage + '")' }} role="img" aria-label={HERO.src?HERO.alt:"Détail de tuiles en terre cuite, photographie d’illustration"} />
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>ARTISAN COUVREUR · BORDEAUX & ALENTOURS</p>
          <h1 id="home-hero-title">Votre maison.<br /><em>Notre savoir-faire.</em></h1>
          <p className={styles.heroSub}>Couverture, rénovation et étanchéité à Bordeaux et dans les communes voisines.</p>
          <div className={styles.heroActions}>
            <Link href="/demande-de-devis" className={styles.lightButton}>Demander un devis <Arrow/></Link>
            <Link href="/rendez-vous" className={styles.outlineButton}>Prendre rendez-vous <Arrow/></Link>
          </div>
        </div>
        <div className={styles.heroBottom}>
          <span>{HERO.src?"COUVERTURE · RÉNOVATION · ÉTANCHÉITÉ":"PHOTOGRAPHIE D’ILLUSTRATION"}</span>
          <a href="#expertises">DÉCOUVRIR NOS EXPERTISES <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={styles.humanStrip}><div className={styles.shell}><div className={styles.humanRow}><div className={styles.portrait}><PhotoSlot src={PORTRAIT.src} alt={PORTRAIT.alt} label="Portrait à intégrer" portrait/></div><div><p className={styles.miniLabel}>Un interlocuteur dédié</p><h2>Votre artisan, à vos côtés.</h2><p>Un accompagnement de votre premier appel aux finitions.</p></div><Link href="/entreprise" className={styles.darkLink}>Faisons connaissance <Arrow/></Link></div></div></section>
      <section className={styles.expertise} id="expertises" aria-labelledby="home-expertise-title">
        <div className={styles.shell}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.miniLabel}>LE CHAMP DE NOS INTERVENTIONS</p>
              <h2 id="home-expertise-title">Nos expertises.</h2>
            </div>
            <Link href="/prestations" className={styles.headerLink}>Toutes les prestations <Arrow/></Link>
          </div>
          <ScrollComposition><div data-motion="up"><ServicesMotion services={SERVICES}/></div></ScrollComposition><p className={styles.serviceNote}>Chaque toiture est différente. Nous adaptons les interventions à l’état de l’existant.</p>
        </div>
      </section>

      <HouseJourney image={HOUSE.src || "/images/editorial/maison.webp"}/>

      <ScrollComposition><section className={styles.craft} aria-labelledby="craft-heading">
        <div className={styles.craftPhoto} data-motion="left"><PhotoSlot src={CRAFT.src} alt={CRAFT.alt} label="Photo de l’artisan en intervention à intégrer"/></div>
        <div className={styles.craftCopy} data-motion="right">
          <span className={styles.craftEyebrow}>LE GESTE & LA MATIÈRE</span>
          <h2 id="craft-heading">Des toitures<br />qui traversent<br /><em>le temps.</em></h2>
          <p>Un chantier réussi se reconnaît dans le soin apporté aux détails. De l’étude des besoins aux finitions, nous recherchons la solution adaptée à chaque habitation.</p>
          <Link href="/entreprise" className={styles.darkLink}>Découvrir notre approche <Arrow/></Link>
        </div>
      </section></ScrollComposition>

      <Portfolio projects={projects}/>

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
