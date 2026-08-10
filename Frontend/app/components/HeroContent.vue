<template>
  <div class="text-center mt-16 px-4">
    <!-- Pill Badge -->
    <div class="inline-flex items-center space-x-2 bg-[#1b1437]/60 border border-[#3b3273] px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm">
      <span class="text-[#7c75ff] text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        AI-Powered Code Analysis
      </span>
    </div>

    <!-- Main Headings -->
    <h1 class="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
      Write better code.
    </h1>
    <h2 class="text-4xl md:text-6xl font-extrabold text-[#5350f6] tracking-tight mb-8">
      Ship with confidence.
    </h2>

    <!-- Subtitle Description -->
    <p class="text-gray-400 text-lg md:text-xl font-normal max-w-2xl mx-auto leading-relaxed mb-12">
      Get instant, in-depth code reviews powered by AI. Catch bugs, 
      security vulnerabilities, and performance issues before they reach production.
    </p>

    <!-- Call to Actions -->
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button class="w-full sm:w-auto bg-[#5350f6] hover:bg-[#423ed8] text-white px-8 py-3.5 rounded-lg font-medium text-base transition-all flex items-center justify-center gap-2 group shadow-lg shadow-[#5350f6]/30">
        Start Reviewing Free
        <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
      </button>
      <button class="w-full sm:w-auto bg-transparent border border-gray-800 hover:border-gray-600 text-gray-300 hover:text-white px-8 py-3.5 rounded-lg font-medium text-base transition-all">
        See How It Works
      </button>
    </div>
  </div>
</template>
