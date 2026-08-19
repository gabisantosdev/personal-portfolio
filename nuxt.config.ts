// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'GABRIELSCOUTINHO', // default fallback title
      meta: [{ name: 'description', content: 'Desenvolvedor Web' }],
      htmlAttrs: {
        lang: 'pt_BR',
      },
      // link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
})
