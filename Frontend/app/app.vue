<template>
  <div>
    <NuxtLoadingIndicator color="#7c3aed" :height="3" />
    <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:z-50 focus:rounded-md focus:shadow-lg">
      Skip to main content
    </a>
    <NuxtLayout class="min-h-screen bg-[#0a0516] antialiased selection:bg-[#5350f6]/30 selection:text-white">
      <main id="main-content">
        <NuxtPage />
      </main>
    </NuxtLayout>
  </div>
</template>


<!-- Sonner -->