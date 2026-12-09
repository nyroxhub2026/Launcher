export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  app: {
    head: {
    }
  },

  vite: {
    server: {
      strictPort: true,
       watch: {
        ignored: ['**/src-tauri/**']
      },
      hmr: {
        protocol: 'ws',
        host: '0.0.0.0',
        port: 3001,
      },
    },
    envPrefix: ['VITE_', 'TAURI_'],
    optimizeDeps: {
      include: ['vue-draggable-plus'],
    },
  },

  nitro: {
    static: true,
    ignore: ['src-tauri/**']
  },

  icon: {
    clientBundle: {
      scan: true,
      includeCustomCollections: true,
      sizeLimitKb: 512,
    },
    fallbackToApi: false,
  },

  css: ['~/assets/css/main.css'],

  modules: [
    '@pinia/nuxt',
    '@nuxt/ui',
    '@nuxtjs/i18n',
  ],

  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'hy',
    lazy: true,
    locales: [
      { code: 'hy', name: 'Հայերեն', file: 'hy.json' },
    ],

    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'armzone_locale',
      fallbackLocale: 'en',
      alwaysRedirect: false,
    },
  },
})
