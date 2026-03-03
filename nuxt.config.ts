// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    steamApiKey: '',
    steamUserId: '',
  },
  alias: {
    '@': './',
  },
  css: [
    '@unocss/reset/tailwind.css'
  ],
  modules: ['@unocss/nuxt', '@nuxt/image'],
  imports: {
    dirs: [
      'shared/types',
      'shared/utils'
    ]
  },


})