import membre from '../data/membre.json'

const CIRCUITS = { jaune: 'Jaune', vert: 'Vert', bleu: 'Bleu', orange: 'Orange', rouge: 'Rouge', noir: 'Noir' }
const NIVEAUX = { vert: 'Débutant', orange: 'Intermédiaire', noir: 'Confirmé' }

export default function espace() {
  const max = Math.max(...membre.semaines.map((s) => s.blocs))
  return {
    ...membre,
    nomCircuit: (c) => CIRCUITS[c],
    nomNiveau: (n) => NIVEAUX[n],
    hauteur: (n) => Math.round((n / max) * 100) + '%',
    derniere: (i) => i === membre.semaines.length - 1,
    actif: 'apercu',
  }
}