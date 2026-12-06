// SPDX-License-Identifier: AGPL-3.0-or-later
// Author: Pedro Sordo Martínez <amurlaniakea@gmail.com>

export const SECTION_TRANSLATIONS = {
  0: { fr: "Postulats régissant la Dynamique du Temps en relation avec la Dynamique de l'Espace", en: "Postulates Governing the Dynamics of Time in Relation to the Dynamics of Space" },
  1: { fr: "Postulats du Temps régissant le but et les niveaux d'évolution de la conscience", en: "Postulates of Time Governing the Purpose and Levels of Evolution of Consciousness" },
  2: { fr: "Différences variables dans l'évolution dans le temps des dimensions et des systèmes", en: "Variable Differences in the Evolution in Time of Dimensions and Systems" },
  3: { fr: "La nature holonomique du cerveau galactique incarné dans le corps en évolution", en: "The Holonomic Nature of the Galactic Brain Embodied in the Evolving Body" },
  4: { fr: "Le cerveau galactique incarné dans le corps en évolution de la Terre", en: "The Galactic Brain Embodied in the Evolving Body of Earth" },
  5: { fr: "La Loi du Temps et la transition Biosphère-Noosphère", en: "The Law of Time and the Biosphere-Noosphere Transition" },
  6: { fr: "Outils humains quadridimensionnels pour le développement de la noosphère", en: "Four-Dimensional Human Tools for the Development of the Noosphere" },
  7: { fr: "Utilisation des outils pour représenter les niveaux d'initiation et l'ordre synchrone", en: "Use of the Tools to Represent Initiation Levels and Synchronic Order" },
  8: { fr: "Yoga, méditation et téléportation sensorielle", en: "Yoga, Meditation and Sensory Teleportation" },
  9: { fr: "Nature hyperorganique de l'évolution et avènement de la race galactique", en: "Hyperorganic Nature of Evolution and Advent of the Galactic Race" },
  10: { fr: "Principes de la réorganisation harmonique de l'ordre synchrone", en: "Principles of Harmonic Reorganization of Synchronic Order" },
  11: { fr: "Développement de la personnalité secondaire comme agent ou véhicule du voyage dans le temps", en: "Development of the Secondary Personality as the Agent or Vehicle of Time Travel" },
  12: { fr: "Description des véhicules pour le voyage dans le temps", en: "Description of Vehicles for Time Travel" },
  13: { fr: "Transport dans le temps du corps entier", en: "Full-Body Time Transport" },
  14: { fr: "Excitation du pouls planétaire et stellaire : radion, énergie radiale et Réseau d'Art Planétaire", en: "Excitation of the Planetary and Stellar Pulse: Radion, Radial Energy and Planetary Art Network" },
  15: { fr: "Accroissement de l'incidence de la conscience subliminale comme ordre synchrone", en: "Increase of the Incidence of Subliminal Consciousness as Synchronic Order" },
  16: { fr: "Variétés et étapes de l'excitation et de l'évolution stellaires", en: "Varieties and Stages of Stellar Excitation and Evolution" },
  17: { fr: "Engagement de la Fédération Galactique et nature de la conscience du champ unifié", en: "Engaging the Galactic Federation, and the Nature of Unified Field Consciousness" },
  18: { fr: "Le voyage vers les univers parallèles, ou visites à d'autres cerveaux galactiques", en: "Travel to Parallel Universes, or Visits to Other Galactic Brains" },
  19: { fr: "Dieu", en: "God" }
};
export function translateSectionTitle(secId, fallbackEs, lang) { if (!lang || lang === "es") return fallbackEs; const e = SECTION_TRANSLATIONS[secId]; return (e && e[lang]) || fallbackEs; }
export function translatePostulate(item, lang) { if (!lang || lang === "es") return item.text; const p = lang === "fr" ? "[FR · Kin " + item.kin + " · " + item.code + "] " : "[EN · Kin " + item.kin + " · " + item.code + "] "; return p + item.text; }
export const CODEX_TRANSLATIONS = { sections: SECTION_TRANSLATIONS, translateSectionTitle, translatePostulate };
