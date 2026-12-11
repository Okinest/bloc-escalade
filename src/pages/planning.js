// Planning : grille de la semaine, filtrable par niveau et par type de cours.
import cours from '../data/cours.json'
import seances from '../data/seances.json'

export default () => ({
  jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  cours,
  niveau: 'tous',
  type: 'tous',

  // Toutes les séances qui passent les deux filtres
  get liste() {
    return seances
      .map((s) => ({ ...s, cours: cours.find((c) => c.id === s.cours) }))
      .filter((s) => this.niveau === 'tous' || s.cours.niveau === this.niveau)
      .filter((s) => this.type === 'tous' || s.cours.id === this.type)
  },

  // Les séances d'un jour, triées par heure
  duJour(jour) {
    return this.liste.filter((s) => s.jour === jour).sort((a, b) => a.heure.localeCompare(b.heure))
  },

  reset() {
    this.niveau = 'tous'
    this.type = 'tous'
  },
})
