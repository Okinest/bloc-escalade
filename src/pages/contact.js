const MIN = 20

export default function contact() {
  return {
    min: MIN,
    faq: [
      { q: "Je n'ai jamais grimpé, je peux venir ?", r: "Oui ! Les blocs jaunes sont faits pour les premiers pas, et un moniteur fait une présentation de sécurité de 10 minutes à chaque arrivée." },
      { q: 'Faut-il réserver pour la grimpe libre ?', r: "Non, la grimpe libre est en accès direct. La réservation n'est nécessaire que pour les cours." },
      { q: 'Quel matériel faut-il apporter ?', r: "Une tenue souple suffit. Les chaussons peuvent être loués sur place (4 € par personne) et la magnésie aussi (2 €)." },
      { q: 'À partir de quel âge peut-on grimper ?', r: "Dès 8 ans avec les cours Kids. Les mineurs doivent être accompagnés en grimpe libre." },
      { q: 'Puis-je suspendre mon abonnement ?', r: "Oui, jusqu'à deux mois par an : écris-nous via le formulaire en choisissant le sujet « Abonnement »." },
    ],
    form: { nom: '', email: '', sujet: '', message: '' },
    erreurs: {},
    envoye: false,

    valider() {
      const e = {}
      if (!this.form.nom.trim()) e.nom = 'Indique ton nom.'
      if (!this.form.email.trim()) e.email = 'Indique ton e-mail.'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) e.email = "Cette adresse e-mail n'est pas valide."
      if (!this.form.sujet) e.sujet = 'Choisis un sujet.'
      if (this.form.message.trim().length < MIN) e.message = `Ton message doit faire au moins ${MIN} caractères.`
      this.erreurs = e
      return Object.keys(e).length === 0
    },

    envoyer() {
      if (!this.valider()) {
        this.$nextTick(() => this.$root.querySelector('[aria-invalid="true"]')?.focus())
        return
      }
      this.envoye = true
    },

    recommencer() {
      this.form = { nom: '', email: '', sujet: '', message: '' }
      this.erreurs = {}
      this.envoye = false
    },
  }
}