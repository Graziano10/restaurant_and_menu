export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@vueuse/nuxt'],
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Ristorante Belvedere — L\'Arte della Cucina Italiana',
      meta: [
        { name: 'description', content: 'Ristorante Belvedere: cucina italiana d\'eccellenza nel cuore della Toscana. Prenota il tuo tavolo e lasciati conquistare da sapori autentici e un\'atmosfera raffinata.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Lato:wght@300;400;700;900&display=swap',
        },
      ],
    },
  },

  typescript: {
    strict: true,
  },
})
