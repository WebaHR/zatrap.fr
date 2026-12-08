"use client";

import { useState } from "react";
import styles from "./TwoColumns.module.css";

export default function ExpandableBio() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <h2 className={styles.heading}>Régis Granville, artiste visuel et plasticien</h2>
      <div
        id="bio-text-panel"
        className={`${styles.textContent} ${
          expanded ? styles.textContentExpanded : styles.textContentCollapsed
        }`}
      >
        <p className={styles.paragraph}>
          Au-delà de la toile, l&apos;artiste libère l&apos;œuvre de son
          cadre traditionnel pour concevoir des installations immersives où
          le spectateur devient acteur. C’est le cœur de son projet
          magistral, Zatrap’. Inspiré par la tradition martiniquaise du
          piège à crabes de terre et le mythique crabe violoniste —
          poétiquement nommé « Cé ma faute » en raison du mouvement de sa
          pince rappelant le mea culpa —, ce dispositif monumental
          transcende le folklore pour devenir une odyssée anthropologique
          universelle.
        </p>
        <p className={styles.paragraph}>
          Ici, l&apos;homme moderne, prisonnier de ses certitudes, est
          invité à se laisser piéger pour mieux se libérer. De
          l&apos;arche minérale à l&apos;antre mémoriel, le visiteur
          traverse un rite de passage sensoriel total où résonnent les
          échos d&apos;Eugène Mona et la grandeur de Verdi. Véritable
          électrochoc humaniste face à une époque hyper-connectée mais
          isolée, Zatrap’ et l&apos;œuvre de Régis Granville rappellent
          l&apos;essentiel : briser l&apos;indifférence, éveiller les cinq
          sens et renouer avec la profondeur de son propre Soi. Car au bout
          du compte, Zatrap’ n&apos;est pas seulement une installation,
          c’est une expérience à voir, à écouter, à respirer, à goûter et
          à toucher dans un souffle organique : c&apos;est une offrande,
          une vérité posée là, qui nous murmure qu&apos;il est encore temps
          de se reconnecter au vivant.
        </p>
        <p className={`${styles.paragraph} ${styles.paragraphItalic}`}>
          À vous, désormais, de la faire naître...
        </p>

        <hr className={styles.videoSeparator} />

        <h2 className={styles.heading}>Régis Granville, visual artist and sculptor</h2>
        <p className={styles.paragraph}>
          Beyond the canvas, the artist liberates the artwork from its
          traditional frame to conceive immersive installations where
          the viewer becomes an active participant. This is the very
          heart of his masterly project, Zatrap&rsquo;. Inspired by the
          Martinican tradition of the land crab trap and the iconic
          fiddler crab—poetically named &quot;Cé ma faute&quot;
          (&quot;It&rsquo;s my fault&quot;) because the movement of its
          claw evokes a mea culpa—, this monumental installation
          transcends folklore to become a universal anthropological
          odyssey.
        </p>
        <p className={styles.paragraph}>
          Here, modern human beings, imprisoned by their certainties,
          are invited to let themselves be trapped in order to better
          liberate themselves. From the mineral arch to the memorial
          lair, the visitor traverses a total, sensory rite of passage
          resonating with the echoes of Eugène Mona and the grandeur
          of Verdi. A true humanist awakening in an era that is
          hyper-connected yet isolated, Zatrap&rsquo; and the work of
          Régis Granville recall what is essential: shattering
          indifference, awakening the five senses, and reconnecting
          with the depth of one&apos;s own Self. For in the end,
          Zatrap&rsquo; is not merely an installation; it is an
          experience to be seen, heard, breathed, tasted, and touched
          in a single organic breath: It is an offering, a truth laid
          bare whispering to us that there is still time to reconnect
          with the living world.
        </p>
        <p className={`${styles.paragraph} ${styles.paragraphItalic}`}>
          Now it is up to you to bring it to life...
        </p>
      </div>
      <button
        type="button"
        className={styles.readMoreButton}
        aria-expanded={expanded}
        aria-controls="bio-text-panel"
        aria-label={expanded ? "Fermer la présentation" : "Lire la présentation"}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? "Lire moins" : "Lire plus"}
        <svg
          width="20"
          height="12"
          viewBox="0 0 20 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${styles.readMoreIcon} ${expanded ? styles.readMoreIconOpen : ""}`}
          aria-hidden="true"
        >
          <path
            d="M1 1L10 10L19 1"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  );
}
