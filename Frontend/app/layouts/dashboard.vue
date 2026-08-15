<template>
  <div class="min-h-screen bg-[#0B0A11] text-gray-100 font-sans">
    <!-- Sticky Navbar -->
    <header class="sticky top-0 z-50 bg-[#0B0A11]/80 backdrop-blur-md border-b border-gray-800/60 px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2 text-violet-400 font-semibold text-lg">
          <span class="text-xl">&lt;/&gt;</span>
          <span>CodeLens</span>
        </div>
        
        <!-- Navigation Links (Static) -->
        <nav class="flex items-center gap-6 text-sm text-gray-400">
          <span class="flex items-center gap-1 text-violet-400 bg-violet-500/10 px-3 py-1.5 rounded-lg cursor-pointer">
            <span class="text-xs">📊</span> Dashboard
          </span>
          <span class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs">&lt;/&gt;</span> New Review
          </span>
          <span class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs">🕒</span> History
          </span>
          <span class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs">⚖️</span> Compare
          </span>
        </nav>
      </div>
    </header>

    <!-- Page Content -->
    <main class="max-w-7xl mx-auto py-6">
      <slot />
    </main>
  </div>
</template>
