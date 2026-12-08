import styles from "./TwoColumns.module.css";

export default function ExpandableVideoText() {
  return (
    <>
      <h3 className={styles.videoTitle}>ZATRAP&apos; – L&apos;APPÂT SACRÉ</h3>
      <p className={styles.videoTagline}>Une Odyssée anthropologique</p>
      <div id="video-text-panel" className={styles.videoTextContent}>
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
          l&apos;intime renoue enfin avec l&apos;universel. Parce que
          piéger l&apos;autre, c&apos;est finalement s&apos;offrir
          soi-même au piège de l&apos;éveil.
        </p>
        <p className={styles.videoNote}>
          « Une vidéo d&apos;animation 3D de 2 minutes du projet est
          disponible ici-même sur le site ».
        </p>
      </div>

      <hr className={styles.videoSeparator} />

      <h3 className={styles.videoTitle}>ZATRAP&apos; – THE SACRED BAIT</h3>
      <p className={styles.videoTagline}>An Anthropological Odyssey</p>
      <div className={styles.videoTextContent}>
        <p className={styles.videoByline}>
          Régis Granville&rsquo;s Immersive Installation
        </p>
        <p className={styles.videoParagraph}>
          The zatrap&apos;, a traditional Martinican crab trap, becomes
          here the pivot of a universal reflection. Régis Granville, an
          artist living and working in Paris, repurposes this everyday
          object to turn the visitor into the protagonist of an
          initiatory experience: that of capturing oneself.
        </p>
        <p className={styles.videoParagraph}>
          In four acts, the installation invites a sensory immersion —
          from the &ldquo;threshold of humility&rdquo; to the final
          &ldquo;transmutation&rdquo;. The visitor moves through a
          structure evoking the galleries of a burrow, questioning,
          through a shift in perspective, their own human condition and
          relationship to the living world. Between the rural memory of
          the French Antilles, French heritage and a sacred dimension,
          Zatrap&apos; becomes the stage for a metamorphosis: here, the
          ritual-work transcends reality, inviting the visitor to cross
          their own zones of shadow to reach, as trapper trapped, a
          quest for light where the intimate finally reunites with the
          universal. Because to trap the other is, in the end, to offer
          oneself to the trap of awakening.
        </p>
        <p className={styles.videoNote}>
          &ldquo;A 2-minute 3D animated video of the project is
          available right here on the site&rdquo;.
        </p>
      </div>
    </>
  );
}
