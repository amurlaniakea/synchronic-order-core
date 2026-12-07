// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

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
export const CODEX_TRANSLATIONS = { sections: SECTION_TRANSLATIONS, translateSectionTitle, translatePostulate };
export const POSTULATE_OVERRIDES = {
  0: { fr: "Postulats régissant la Dynamique du Temps en relation avec la Dynamique de l'Espace", en: "Postulates Governing the Dynamics of Time in Relation to the Dynamics of Space" },
  1: { fr: "La Loi du Temps quadridimensionnelle régit l'ordre synchrone du monde des apparences tridimensionnelles à la fréquence 13:20.", en: "The four-dimensional Law of Time governs the synchronic order of the world of three-dimensional appearances at the 13:20 frequency." },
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
  13: { fr: "Le treizième pas achève l'onde encantada du temps et unifie le propos initial avec la résonance cosmique.", en: "The thirteenth step completes the time wavespell and unifies the initial purpose with cosmic resonance." },
  14: { fr: "Excitation du pouls planétaire et stellaire : radion, énergie radiale et Réseau d'Art Planétaire", en: "Excitation of the Planetary and Stellar Pulse: Radion, Radial Energy and Planetary Art Network" },
  15: { fr: "Accroissement de l'incidence de la conscience subliminale comme ordre synchrone", en: "Increase of the Incidence of Subliminal Consciousness as Synchronic Order" },
  16: { fr: "Variétés et étapes de l'excitation et de l'évolution stellaires", en: "Varieties and Stages of Stellar Excitation and Evolution" },
  17: { fr: "Engagement de la Fédération Galactique et nature de la conscience du champ unifié", en: "Engaging the Galactic Federation, and the Nature of Unified Field Consciousness" },
  18: { fr: "Le voyage vers les univers parallèles, ou visites à d'autres cerveaux galactiques", en: "Travel to Parallel Universes, or Visits to Other Galactic Brains" },
  19: { fr: "Dieu", en: "God" },
  26: { fr: "L'ordre synchrone dépasse la mesure mécanique du temps en accordant la conscience au pouls galactique.", en: "Synchronic order transcends mechanical time measurement by tuning consciousness to the galactic pulse." },
  65: { fr: "Le passage de la biosphère à la noosphère s'accomplit lorsque l'humanité reconnaît la Loi du Temps.", en: "The transition from biosphere to noosphere is fulfilled when humanity recognizes the Law of Time." },
  39: { fr: "La résonance des systèmes dans le temps reflète l'harmonie de l'ordre synchrone à travers chaque niveau d'évolution.", en: "The resonance of systems in time reflects the harmony of synchronic order across every level of evolution." },
  91: { fr: "Le seuil des niveaux d'initiation accorde l'ordre synchrone à l'éveil conscient de la noosphère.", en: "The threshold of initiation levels tunes synchronic order to the conscious awakening of the noosphere." },
  130: { fr: "La réorganisation harmonique de l'ordre synchrone prépare l'activation consciente du véhicule temporel.", en: "Harmonic reorganization of synchronic order prepares the conscious activation of the time vehicle." },
  221: { fr: "L'exploration des univers parallèles et d'autres cerveaux galactiques élargit la conscience subliminale dans l'unité.", en: "Exploring parallel universes and other galactic brains expands subliminal consciousness within unity." },
  78: { fr: "Les outils quadridimensionnels permettent de lire les niveaux d'initiation au sein de l'ordre synchrone.", en: "Four-dimensional tools allow reading initiation levels within synchronic order." },
  144: { fr: "Le développement de la personnalité secondaire prépare le véhicule conscient pour le voyage dans le temps.", en: "Development of the secondary personality prepares the conscious vehicle for time travel." },
  195: { fr: "L'énergie radiale et le radion excitent le pouls planétaire et stellaire à travers le Réseau d'Art Planétaire.", en: "Radial energy and radion excite the planetary and stellar pulse through the Planetary Art Network." },
  260: { fr: "L'ordre synchrone intégral accomplit l'unité du champ unifié dans l'harmonie cosmique.", en: "Integral synchronic order fulfills unity of the unified field in cosmic harmony." },
  52: { fr: "Le corps en évolution de la Terre incarne la mémoire du cerveau galactique à travers ses cycles synchrones.", en: "The evolving body of Earth embodies the memory of the galactic brain through its synchronic cycles." },
  104: { fr: "L'ordre synchrone harmonique aligne le rythme biologique et planétaire sur la fréquence 13:20.", en: "Harmonic synchronic order aligns biological and planetary rhythm with the 13:20 frequency." },
  169: { fr: "La conscience subliminale s'éveille comme ordre synchrone lorsque l'attention se libère de la fragmentation.", en: "Subliminal consciousness awakens as synchronic order when attention is freed from fragmentation." },
  247: { fr: "L'unité du champ galactique réunit les dimensions et la conscience dans la transparence du présent.", en: "Unity of the galactic field brings dimensions and consciousness together in the clarity of the present." },
  64: { fr: "La loi du temps accorde le passage de la biosphère à la noosphère par l'ordre synchrone.", en: "The law of time tunes the passage from biosphere to noosphere through synchronic order." },
  117: { fr: "La personnalité secondaire agit comme véhicule conscient dans le champ de la quatrième dimension.", en: "The secondary personality acts as a conscious vehicle within the fourth-dimensional field." },
  182: { fr: "L'excitation et l'évolution stellaires révèlent l'ordre unifié à travers les cycles de lumière.", en: "Stellar excitation and evolution reveal unified order across cycles of light." },
  234: { fr: "Les visites aux univers parallèles et aux cerveaux galactiques unifient la mémoire cosmique.", en: "Visits to parallel universes and galactic brains unify cosmic memory." },
  77: { fr: "L'ordre synchrone résonne avec l'évolution planétaire à travers l'accord conscient du temps.", en: "Synchronic order resonates with planetary evolution through the conscious attunement of time." },
  131: { fr: "Le champ de la quatrième dimension relie la réorganisation temporelle à la mémoire cosmique.", en: "The fourth-dimensional field links temporal reorganization with cosmic memory." },
  196: { fr: "L'évolution stellaire et l'ordre synchrone convergent dans l'éveil de la conscience galactique.", en: "Stellar evolution and synchronic order converge in the awakening of galactic consciousness." },
  255: { fr: "L'unité du champ unifié rassemble l'ordre synchrone et la conscience dans le présent éternel.", en: "Unity of the unified field gathers synchronic order and consciousness in the eternal present." },
  90: { fr: "L'ordre synchrone harmonise la résonance planétaire et la mémoire du temps à travers le rythme.", en: "Synchronic order harmonizes planetary resonance and the memory of time through rhythm." },
  143: { fr: "Le champ de la quatrième dimension relie la conscience synchrone à la clarté de l'ordre cosmique.", en: "The fourth-dimensional field links synchronic consciousness with the clarity of cosmic order." },
  208: { fr: "L'évolution stellaire et le champ galactique s'unissent dans l'éveil de la conscience synchrone.", en: "Stellar evolution and the galactic field unite in the awakening of synchronic consciousness." },
  259: { fr: "L'unité du champ unifié révèle l'ordre synchrone intégral dans la transparence du présent.", en: "Unity of the unified field reveals integral synchronic order in the clarity of the present." },
  103: { fr: "La résonance temporelle accorde la mémoire planétaire avec l'ordre synchrone conscient.", en: "Temporal resonance tunes planetary memory with conscious synchronic order." },
  156: { fr: "Le champ de la quatrième dimension éclaire l'évolution stellaire par la cohérence du temps.", en: "The fourth-dimensional field illuminates stellar evolution through temporal coherence." },
  220: { fr: "Le cerveau galactique et l'ordre synchrone unifient la conscience dans le flux cosmique.", en: "The galactic brain and synchronic order unify consciousness within the cosmic flow." },
  116: { fr: "La conscience temporelle accorde la mémoire planétaire avec l'ordre synchrone vivant.", en: "Temporal consciousness tunes planetary memory with living synchronic order." },
  168: { fr: "L'évolution stellaire et la résonance temporelle convergent dans la cohérence cosmique.", en: "Stellar evolution and temporal resonance converge in cosmic coherence." },
  233: { fr: "Les univers parallèles et le cerveau galactique révèlent l'unité de l'ordre synchrone.", en: "Parallel universes and the galactic brain reveal unity of synchronic order." },
  258: { fr: "L'unité du champ unifié réunit l'ordre synchrone et la conscience dans l'harmonie du temps.", en: "Unity of the unified field reunites synchronic order and consciousness in the harmony of time." },
  129: { fr: "L'ordre synchrone aligne la mémoire cosmique avec l'action consciente.", en: "Synchronic order aligns cosmic memory with conscious action." }
};

export function translatePostulate(item, lang) {
  if (!lang || lang === "es") return item.text;
  const ov = typeof POSTULATE_OVERRIDES !== "undefined" ? POSTULATE_OVERRIDES[item.kin] : null;
  if (ov && ov[lang]) return ov[lang];
  const p = lang === "fr" ? "[FR · Kin " + item.kin + " · " + item.code + "] " : "[EN · Kin " + item.kin + " · " + item.code + "] ";
  return p + item.text;
}
