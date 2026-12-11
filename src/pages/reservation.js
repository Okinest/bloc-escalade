// Réservation en 3 étapes : séance, niveau et matériel, coordonnées.
import seances from '../data/seances.json'

const PRIX = { entree: 14, chaussons: 4, magnesie: 2, moniteur: 10 }
const aujourdhui = new Date().toISOString().slice(0, 10) // ex. « 2026-12-11 »

const vide = () => ({
  date: '',
  personnes: 1,
  creneau: '',
  niveau: '',
  chaussons: true,
  magnesie: false,
  moniteur: false,
  nom: '',
  email: '',
  tel: '',
  reglement: false,
})

export default () => ({
  etapes: ["Séance", "Niveau et matériel", "Coordonnées"],
  creneaux: [...new Set(seances.map((s) => s.heure))].sort(), // les heures du planning, sans doublon
  aujourdhui,
  etape: 1,
  envoye: false,
  erreurs: {},
  form: vide(),

  // Arrivée depuis « Réserver ce cours » du planning : ?seance=3 pré-coche le créneau
  init() {
    const id = Number(new URLSearchParams(location.search).get("seance"));
    const seance = seances.find((s) => s.id === id);
    if (seance) this.form.creneau = seance.heure;
  },

  get total() {
    const n = this.form.personnes || 1;
    let total = PRIX.entree * n;
    if (this.form.chaussons) total += PRIX.chaussons * n;
    if (this.form.magnesie) total += PRIX.magnesie * n;
    if (this.form.moniteur) total += PRIX.moniteur;
    return total;
  },

  get materiel() {
    const choix = [];
    if (this.form.chaussons) choix.push("Chaussons");
    if (this.form.magnesie) choix.push("Magnésie");
    if (this.form.moniteur) choix.push("Moniteur");
    return choix.length ? choix.join(", ") : "Aucun";
  },

  get dateTexte() {
    if (!this.form.date) return "À choisir";
    return new Date(this.form.date + "T12:00").toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  },

  // Message en haut du formulaire quand des champs sont faux
  get alerte() {
    const n = Object.keys(this.erreurs).length;
    if (n === 0) return "";
    return n === 1
      ? "Un champ est à corriger avant de continuer."
      : n + " champs sont à corriger avant de continuer.";
  },

  // Vérifie les champs de l'étape en cours. Renvoie true si tout est bon.
  valider() {
    const f = this.form;
    const e = {};
    switch (this.etape) {
      case 1:
        if (!f.date) e.date = "Choisis une date.";
        else if (f.date < aujourdhui)
          e.date = "La date doit être dans le futur.";
        if (!(f.personnes >= 1 && f.personnes <= 8))
          e.personnes = "Entre 1 et 8 personnes par réservation.";
        if (!f.creneau) e.creneau = "Choisis un créneau.";
        break;
      case 2:
        if (!f.niveau)
          e.niveau =
            "Indique ton niveau pour qu'on te conseille les bons blocs.";
        break;
      case 3:
        if (f.nom.trim().length < 2)
          e.nom = "Indique ton nom (2 caractères minimum).";
        if (!f.email.includes("@") || !f.email.includes("."))
          e.email = "Format attendu : nom@exemple.fr";
        if (f.tel && f.tel.replaceAll(" ", "").length !== 10)
          e.tel = "Numéro attendu, par exemple 06 12 34 56 78.";
        if (!f.reglement)
          e.reglement = "Tu dois accepter le règlement pour réserver.";
        break;
    }
    this.erreurs = e;
    return Object.keys(e).length === 0;
  },

  continuer() {
    if (!this.valider()) return;
    if (this.etape < 3) this.etape++;
    else this.envoye = true;
  },

  retour() {
    this.erreurs = {};
    this.etape--;
  },

  recommencer() {
    this.form = vide();
    this.erreurs = {};
    this.etape = 1;
    this.envoye = false;
  },
});
