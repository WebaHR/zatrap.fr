"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Script from "next/script";
import styles from "./TwoColumns.module.css";
import posterImage from "@/public/images/video-poster.png";

const EMPTY_CONTACT_FORM = { firstName: "", lastName: "", email: "", phone: "", message: "" };
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

function getRecaptchaToken(action) {
  return new Promise((resolve, reject) => {
    if (!window.grecaptcha) {
      reject(new Error("reCAPTCHA non chargé"));
      return;
    }
    window.grecaptcha.ready(() => {
      window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action }).then(resolve).catch(reject);
    });
  });
}

export default function VimeoEmbed({ videoId, title }) {
  const [playing, setPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const wrapRef = useRef(null);

  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState(EMPTY_CONTACT_FORM);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState("");
  const [contactSent, setContactSent] = useState(false);

  function updateContactField(field) {
    return (event) => {
      setContactForm((prev) => ({ ...prev, [field]: event.target.value }));
      setContactError("");
    };
  }

  function closeContactModal() {
    setShowContactModal(false);
    setContactForm(EMPTY_CONTACT_FORM);
    setContactError("");
    setContactSent(false);
  }

  async function handleContactSubmit(event) {
    event.preventDefault();

    if (!contactForm.firstName.trim() || !contactForm.lastName.trim() || !contactForm.email.trim()) {
      setContactError("Merci de remplir les champs obligatoires.");
      return;
    }

    setContactSending(true);
    setContactError("");
    try {
      const recaptchaToken = RECAPTCHA_SITE_KEY ? await getRecaptchaToken("request_code") : undefined;
      const response = await fetch("/api/request-video-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contactForm, recaptchaToken }),
      });
      const data = await response.json();
      if (!data.ok) {
        setContactError(data.error || "Envoi impossible pour le moment.");
        return;
      }
      setContactSent(true);
    } catch {
      setContactError("Envoi impossible pour le moment.");
    } finally {
      setContactSending(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setChecking(true);
    try {
      const response = await fetch("/api/verify-video-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!data.valid) {
        setError(true);
        return;
      }
      setError(false);
      setPassword("");
      setShowModal(false);
      setPlaying(true);
      wrapRef.current?.requestFullscreen?.().catch(() => {});
    } catch {
      setError(true);
    } finally {
      setChecking(false);
    }
  }

  return (
    <>
      {RECAPTCHA_SITE_KEY && (
        <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />
      )}

      <div className={styles.videoWrap} ref={wrapRef}>
        {playing ? (
          <>
            <iframe
              src={`https://player.vimeo.com/video/${videoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1`}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              className={styles.videoIframe}
              title={title}
            />
            <Script src="https://player.vimeo.com/api/player.js" strategy="lazyOnload" />
          </>
        ) : (
          <button
            type="button"
            className={styles.videoPoster}
            onClick={() => setShowModal(true)}
            aria-label={`Lire la vidéo : ${title}`}
          >
            <Image
              src={posterImage}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 560px"
              className={styles.videoPosterImage}
              priority
            />
            <span className={styles.playIcon} aria-hidden="true">▶</span>
          </button>
        )}
      </div>

      <button
        type="button"
        className={styles.requestCodeButton}
        onClick={() => setShowContactModal(true)}
      >
        Demander le code de visionnage
      </button>

      {showModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => setShowModal(false)}
        >
          <form
            className={styles.modalBox}
            role="dialog"
            aria-modal="true"
            aria-label="Accès protégé à la vidéo"
            onClick={(event) => event.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <p className={styles.modalLabel}>Cette vidéo est protégée</p>
            <div className={styles.passwordField}>
              <input
                type={showPassword ? "text" : "password"}
                className={styles.modalInput}
                placeholder="Mot de passe"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError(false);
                }}
                autoFocus
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            {error && (
              <p className={styles.modalError}>Mot de passe incorrect.</p>
            )}
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalCancel}
                onClick={() => setShowModal(false)}
              >
                Annuler
              </button>
              <button type="submit" className={styles.modalSubmit} disabled={checking}>
                {checking ? "Vérification…" : "Valider"}
              </button>
            </div>
          </form>
        </div>
      )}

      {showContactModal && (
        <div className={styles.modalOverlay} onClick={closeContactModal}>
          {contactSent ? (
            <div
              className={styles.modalBox}
              role="dialog"
              aria-modal="true"
              aria-label="Demande envoyée"
              onClick={(event) => event.stopPropagation()}
            >
              <p className={styles.modalLabel}>Votre demande a bien été envoyée. Nous vous recontacterons rapidement.</p>
              <div className={styles.modalActions}>
                <button type="button" className={styles.modalSubmit} onClick={closeContactModal}>
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            <form
              className={styles.modalBox}
              role="dialog"
              aria-modal="true"
              aria-label="Demander le code de visionnage"
              onClick={(event) => event.stopPropagation()}
              onSubmit={handleContactSubmit}
            >
              <p className={styles.modalLabel}>Demander le code de visionnage</p>
              <input
                type="text"
                className={styles.modalInput}
                placeholder="Prénom - Firstname *"
                value={contactForm.firstName}
                onChange={updateContactField("firstName")}
                autoFocus
              />
              <input
                type="text"
                className={styles.modalInput}
                placeholder="Nom - Last Name*"
                value={contactForm.lastName}
                onChange={updateContactField("lastName")}
              />
              <input
                type="email"
                className={styles.modalInput}
                placeholder="Email *"
                value={contactForm.email}
                onChange={updateContactField("email")}
              />
              <input
                type="tel"
                className={styles.modalInput}
                placeholder="Téléphone - Phone"
                value={contactForm.phone}
                onChange={updateContactField("phone")}
              />
              <textarea
                className={styles.modalTextarea}
                placeholder="Message"
                value={contactForm.message}
                onChange={updateContactField("message")}
                rows={3}
              />
              {contactError && <p className={styles.modalError}>{contactError}</p>}
              <div className={styles.modalActions}>
                <button type="button" className={styles.modalCancel} onClick={closeContactModal}>
                  Annuler - Cancel
                </button>
                <button type="submit" className={styles.modalSubmit} disabled={contactSending}>
                  {contactSending ? "Envoi…" : "Envoyer - Send"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
}
