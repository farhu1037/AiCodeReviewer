<template>
  <section class="bg-[#0a0516] py-24 px-6 border-t border-gray-900 text-center relative overflow-hidden">
    <div class="max-w-3xl mx-auto relative z-10">
      
      <!-- Headline Text -->
      <h2 class="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5">
        Ready to write better code?
      </h2>
      
      <!-- Paragraph Content description -->
      <p class="text-gray-400 text-base md:text-lg font-normal max-w-xl mx-auto mb-10 leading-relaxed">
        Join developers who are shipping higher quality code with CodeLens.
      </p>

      <!-- Action element button interface -->
      <div>
        <NuxtLink to="/login" class="bg-[#5350f6] hover:bg-[#423ed8] text-white px-8 py-3.5 rounded-lg font-medium text-base transition-all inline-flex items-center justify-center gap-2 group shadow-lg shadow-[#5350f6]/20">
          Get Started Free  
          <span class="group-hover:translate-x-1 transition-transform font-mono"><ArrowRight :size="18" /></span>
        </NuxtLink>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue';
</script>