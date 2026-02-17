// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig:{
    public:{
      weatherApiKey: process.env.NUXT_PUBLIC_WEATHER_API_KEY,
      weatherApiBase: 'https://api.openweathermap.org/data/2.5'
    }
  },
  modules: [
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxtjs/device',
    '@pinia/nuxt'
  ]
})
