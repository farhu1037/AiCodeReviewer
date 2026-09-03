// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:5000'
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'Automated Code Quality & Security Audits',
      titleTemplate: '%s - AI Code Reviewer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Automated AI-powered code reviews, security vulnerability scanning, and performance recommendations for modern developers.' },
        { name: 'keywords', content: 'code review, AI code review, static analysis, code security, developer tools, Vue, Nuxt' },
        { name: 'author', content: 'AI Code Reviewer Team' },
        // OpenGraph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'AI Code Reviewer - Instant AI Code Analysis' },
        { property: 'og:description', content: 'Paste your code and get instant, intelligent code reviews, security checks, and optimization suggestions.' },
        { property: 'og:site_name', content: 'AI Code Reviewer' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'AI Code Reviewer - Instant AI Code Analysis' },
        { name: 'twitter:description', content: 'Automated AI-powered code reviews, security vulnerability scanning, and performance recommendations.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
})
