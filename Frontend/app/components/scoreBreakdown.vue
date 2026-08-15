<template>
  <div class="w-full md:w-80 flex flex-col gap-4">
    <!-- Radial Average Score Ring -->
    <div class="bg-[#13111C] border border-gray-800/80 rounded-xl p-6 flex flex-col items-center justify-center text-center">
      <h3 class="font-semibold text-sm text-gray-300 self-start mb-4 w-full text-left">Average Score</h3>
      <div class="relative w-36 h-36 flex items-center justify-center">
        <!-- SVG Ring Track -->
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" stroke="#1F1D2C" stroke-width="8" fill="transparent"/>
          <circle cx="50" cy="50" r="40" stroke="#10B981" stroke-width="8" fill="transparent" stroke-dasharray="251.2" stroke-dashoffset="32.6" stroke-linecap="round"/>
        </svg>
        <div class="absolute flex flex-col items-center">
          <span class="text-3xl font-extrabold tracking-tight text-gray-100">87</span>
          <span class="text-[10px] text-gray-500 font-semibold tracking-wider mt-0.5">/ 100</span>
        </div>
      </div>
    </div>

    <!-- Languages Breakdown List -->
    <div class="bg-[#13111C] border border-gray-800/80 rounded-xl p-6">
      <h3 class="font-semibold text-sm text-gray-300 mb-4 flex items-center gap-1.5">
        <span class="text-xs">📈</span> Languages
      </h3>
      <div class="space-y-2">
        <div class="flex items-center justify-between p-3 rounded-lg bg-[#161420]/50 border border-gray-800/30">
          <div>
            <div class="text-xs font-semibold text-gray-200">TypeScript</div>
            <div class="text-[10px] text-gray-500 mt-0.5">1 review</div>
          </div>
          <span class="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-1 rounded">91</span>
        </div>
        <div class="flex items-center justify-between p-3 rounded-lg bg-[#161420]/50 border border-gray-800/30">
          <div>
            <div class="text-xs font-semibold text-gray-200">Python</div>
            <div class="text-[10px] text-gray-500 mt-0.5">1 review</div>
          </div>
          <span class="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-1 rounded">83</span>
        </div>
        <div class="flex items-center justify-between p-3 rounded-lg bg-[#161420]/50 border border-gray-800/30">
          <div>
            <div class="text-xs font-semibold text-gray-200">JavaScript</div>
            <div class="text-[10px] text-gray-500 mt-0.5">1 review</div>
          </div>
          <span class="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-1 rounded">88</span>
        </div>
      </div>
    </div>
  </div>
</template>
