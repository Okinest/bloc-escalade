// Planning : grille de la semaine, filtrable par niveau et par type de cours.
import cours from '../data/cours.json'
import seances from '../data/seances.json'

// On ajoute à chaque séance les infos de son cours (nom, niveau, durée, description)
const toutes = seances.map((s) => ({ ...s, cours: cours.find((c) => c.id === s.cours) }))

export default () => ({
  jours: [
    { id: 'lundi', court: 'Lun' },
    { id: 'mardi', court: 'Mar' },
    { id: 'mercredi', court: 'Mer' },
    { id: 'jeudi', court: 'Jeu' },
    { id: 'vendredi', court: 'Ven' },
    { id: 'samedi', court: 'Sam' },
    { id: 'dimanche', court: 'Dim' },
  ],

  niveaux: [
    { id: 'tous', nom: 'Tous les niveaux' },
    { id: 'vert', nom: 'Débutant' },
    { id: 'orange', nom: 'Intermédiaire' },
    { id: 'noir', nom: 'Confirmé' },
  ],
  cours,
  niveau: 'tous',
  type: 'tous',
  selection: 3, // affichage par défaut

  get liste() {
    return toutes
      .filter((s) => this.niveau === 'tous' || s.cours.niveau === this.niveau)
      .filter((s) => this.type === 'tous' || s.cours.id === this.type)
  },

  get courant() {
    return toutes.find((s) => s.id === this.selection)
  },

  duJour(jour) {
    return this.liste.filter((s) => s.jour === jour).sort((a, b) => a.heure.localeCompare(b.heure))
  },

  nomNiveau(couleur) {
    return this.niveaux.find((n) => n.id === couleur).nom
  },

  places(s) {
    if (s.restantes === 0) return 'Complet'
    return s.restantes === 1 ? '1 place restante' : s.restantes + ' places restantes'
  },

  reset() {
    this.niveau = 'tous'
    this.type = 'tous'
  },
})
