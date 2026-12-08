"use client";

import { useState } from "react";
import styles from "./TwoColumns.module.css";

export default function ExpandableVideoText() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <h3 className={styles.videoTitle}>ZATRAP&apos; – L&apos;APPÂT SACRÉ</h3>
      <p className={styles.videoTagline}>Une Odyssée anthropologique</p>
      <p className={styles.videoByline}>
        Installation immersive de Régis Granville
      </p>
      <p className={styles.videoParagraph}>
        Le zatrap&apos;, piège à crabes traditionnel de Martinique,
        devient ici le pivot d&apos;une réflexion universelle. Regis
        Granville, artiste vivant et travaillant à Paris, détourne
        cet objet du quotidien pour transformer le visiteur en
        acteur d&apos;une expérience initiatique : celle de la
        capture de soi.
      </p>
      <p className={styles.videoParagraph}>
        En quatre actes, l&apos;installation invite à une immersion
        sensorielle — du « seuil de l&apos;humilité » à la «
        transmutation » finale. Le visiteur chemine dans une
        structure évoquant les galeries du terrier pour questionner,
        par un glissement de perspective, sa propre condition
        humaine et son rapport au vivant. Entre mémoire rurale des
        Antilles françaises, héritage français et dimension sacrée,
        Zatrap&apos; devient le théâtre d&apos;une métamorphose :
        ici, l&apos;œuvre-rite transcende le réel, invitant le
        visiteur à traverser ses propres zones d&apos;ombre pour
        atteindre, en piégeur piégé, une quête de lumière où
        l&apos;intime renoue
      </p>

      <div
        id="video-text-panel"
        className={`${styles.textContent} ${
          expanded ? styles.textContentExpanded : styles.videoTextCollapsed
        }`}
      >
        <p className={styles.videoParagraph}>
          enfin avec l&apos;universel. Parce que piéger l&apos;autre,
          c&apos;est finalement s&apos;offrir soi-même au piège de
          l&apos;éveil.
        </p>
        <p className={styles.videoNote}>
          « Une vidéo d&apos;animation 3D de 2 minutes du projet est
          disponible ici-même sur le site ».
        </p>

        <hr className={styles.videoSeparator} />

        {!expanded && (
          <button
            type="button"
            className={styles.readMoreButton}
            aria-expanded={expanded}
            aria-controls="video-text-panel"
            aria-label="Lire la présentation"
            onClick={() => setExpanded(true)}
          >
            English version
            <svg
              width="20"
              height="12"
              viewBox="0 0 20 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.readMoreIcon}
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
        )}

        <h3 className={styles.videoTitle}>ZATRAP&apos; – THE SACRED BAIT</h3>
        <p className={styles.videoTagline}>An Anthropological Odyssey</p>
        <p className={styles.videoByline}>
          Régis Granville&rsquo;s Immersive Installation
        </p>
        <p className={styles.videoParagraph}>
          The zatrap&rsquo;, a traditional Martinican crab trap, serves
          here as the pivot for a universal meditation. Paris-based
          artist Régis Granville subverts this everyday object to turn
          the visitor into an active participant in an initiatory
          journey: the capture of the self.
        </p>
        <p className={styles.videoParagraph}>
          Spread across four acts, the installation invites a sensory
          immersion—from the &quot;threshold of humility&quot; to the
          final &quot;transmutation.&quot; Visitors move through a
          structure evoking burrow tunnel, prompting them to question
          their own human condition and relationship with the living
          world through a shift in perspective. Bridging the rural
          memory of the French West Indies, French heritage, and a
          sacred dimension, Zatrap&rsquo; becomes the theater of a
          metamorphosis. Here, the ritual artwork transcends reality,
          inviting visitors to navigate their own shadows to achieve,
          as both captor and captive, a quest for illumination where
          the intimate finally reconnects with the universal. For to
          trap another is ultimately to offer oneself up to the trap of
          awakening.
        </p>
        <p className={styles.videoNote}>
          &quot;A two-minute 3D animation video of the project is
          available right here on the website&quot;.
        </p>

        {expanded && (
          <button
            type="button"
            className={styles.readMoreButton}
            aria-expanded={expanded}
            aria-controls="video-text-panel"
            aria-label="Fermer la présentation"
            onClick={() => setExpanded(false)}
          >
            Lire moins
            <svg
              width="20"
              height="12"
              viewBox="0 0 20 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`${styles.readMoreIcon} ${styles.readMoreIconOpen}`}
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
        )}
      </div>
    </>
  );
}
