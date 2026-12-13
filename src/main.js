import Alpine from 'alpinejs'
import planning from './pages/planning.js'
import reservation from './pages/reservation.js'
import espace from './pages/espace.js'
import contact from './pages/contact.js'

Alpine.data('espace', espace)
Alpine.data('contact', contact)

// Thème clair/sombre partagé par toutes les pages.
// La classe .dark est déjà posée avant l'affichage par le script de partials/head.html.
Alpine.store('theme', {
  dark: document.documentElement.classList.contains('dark'),
  toggle() {
    this.dark = !this.dark
    document.documentElement.classList.toggle('dark', this.dark)
    localStorage.setItem('theme', this.dark ? 'dark' : 'light')
  },
})

// Navigation : chaque page déclare <body data-page="planning">.
Alpine.store('nav', {
  page: document.body.dataset.page,
  current(name) {
    return this.page === name ? 'page' : null
  },
})

Alpine.data('planning', planning)
Alpine.data('reservation', reservation)

window.Alpine = Alpine
Alpine.start()
