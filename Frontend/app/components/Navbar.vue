<template>
  <header class="bg-[#0a0516] border-b border-gray-900 sticky top-0 z-50">
    <nav class="flex items-center justify-between px-6 py-4  max-w-7xl mx-auto ">
    <!-- Logo -->
    <div class="flex items-center space-x-2 cursor-pointer">
      <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-[#5350f6] text-white font-mono font-bold text-lg">
        &lt;/&gt;
      </div>
      <span class="text-white font-semibold text-lg tracking-wide">CodeLens</span>
    </div>

    <!-- Dashboard Button -->
    <NuxtLink to="/register" class="bg-[#5350f6] hover:bg-[#423ed8] text-white px-5 py-2 rounded-lg font-medium text-sm transition-all shadow-md shadow-[#5350f6]/20">
      Register
    </NuxtLink>
  </nav>
  </header>
</template>
