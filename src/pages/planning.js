// Exemple de composant Alpine alimenté par le JSON. Personne 2 : à compléter (filtres, grille).
import cours from '../data/cours.json'
import seances from '../data/seances.json'

export default () => ({
  niveau: 'tous',
  get liste() {
    return seances
      .map((s) => ({ ...s, cours: cours.find((c) => c.id === s.cours) }))
      .filter((s) => this.niveau === 'tous' || s.cours.niveau === this.niveau)
  },
})
