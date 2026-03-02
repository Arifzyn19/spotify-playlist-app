// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxt/image",
    "@nuxt/icon",
    "@vueuse/nuxt",
    "nuxt-auth-utils",
  ],

  // Enforce Nuxt 4 directory structure if needed, or rely on default Nuxt 4 layout
  future: {
    compatibilityVersion: 4,
  },

  // Environment variables
  runtimeConfig: {
    spotifyClientId: process.env.NUXT_OAUTH_SPOTIFY_CLIENT_ID,
    spotifyClientSecret: process.env.NUXT_OAUTH_SPOTIFY_CLIENT_SECRET,
    oauth: {
      spotify: {
        clientId: process.env.NUXT_OAUTH_SPOTIFY_CLIENT_ID,
        clientSecret: process.env.NUXT_OAUTH_SPOTIFY_CLIENT_SECRET,
      },
    },
  },

  // Image optimization
  image: {
    domains: [
      "i.scdn.co",
      "mosaic.scdn.co",
      "blend-playlist-covers.spotifycdn.com",
    ],
  },
});
