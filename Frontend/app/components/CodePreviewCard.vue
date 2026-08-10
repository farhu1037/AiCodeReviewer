<template>
  <div class="mt-16 max-w-3xl mx-auto px-4 pb-20">
    <div class="bg-[#12111a] border border-gray-900 rounded-2xl p-6 md:p-8 shadow-2xl relative shadow-purple-950/20">
      
      <!-- Mac-style Window Controls -->
      <div class="flex items-center justify-between mb-8 border-b border-gray-900 pb-4">
        <div class="flex items-center space-x-2">
          <span class="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
          <span class="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
          <span class="w-3 h-3 rounded-full bg-[#27c93f]"></span>
          <span class="text-gray-500 font-mono text-sm ml-4">review_result.json</span>
        </div>
      </div>

      <!-- Metrics Row -->
      <div class="grid grid-cols-3 gap-4 text-center mb-8">
        <div>
          <div class="text-4xl md:text-5xl font-bold text-[#27c93f] font-mono">84</div>
          <div class="text-xs font-semibold text-gray-500 tracking-wider mt-2 uppercase">Overall</div>
        </div>
        <div>
          <div class="text-4xl md:text-5xl font-bold text-[#4c6ef5] font-mono">91</div>
          <div class="text-xs font-semibold text-gray-500 tracking-wider mt-2 uppercase">Quality</div>
        </div>
        <div>
          <div class="text-4xl md:text-5xl font-bold text-[#fcc419] font-mono">76</div>
          <div class="text-xs font-semibold text-gray-500 tracking-wider mt-2 uppercase">Security</div>
        </div>
      </div>

      <hr class="border-gray-900 my-6" />

      <!-- Vulnerability Alert Box -->
      <div class="flex items-start space-x-3 bg-[#241315]/40 border border-[#4a1c22] rounded-xl p-4 text-left">
        <!-- Octagon/Warning Icon -->
        <div class="text-[#ff5f56] mt-0.5 shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div>
          <h4 class="text-white text-sm font-semibold tracking-wide">Hardcoded secret detected</h4>
          <p class="text-gray-400 text-xs mt-1 font-mono">
            Line 12: Use environment variables instead of hardcoded API keys.
          </p>
        </div>
      </div>

    </div>
  </div>
</template>
