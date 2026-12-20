export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/tailwindcss'],
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',

  app: {
    baseURL: '/',
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/pt', '/sitemap.xml', '/llms.txt'],
    },
  },

  // urls antigas (antes do site ter inglês) apontam para a versão nova,
  // para o google não dividir a relevância entre duas páginas iguais
  routeRules: {
    '/about': { redirect: { to: '/', statusCode: 301 } },
    '/pt/sobre': { redirect: { to: '/pt', statusCode: 301 } },
    '/sobre': { redirect: { to: '/pt', statusCode: 301 } },
  },

  css: ['~/assets/css/main.css'],
})
