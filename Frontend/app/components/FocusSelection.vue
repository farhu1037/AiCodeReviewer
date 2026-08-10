<script setup>
import { ref } from 'vue'

const activeTab = ref('Full Review')

const categories = [
  { 
    name: 'Full Review', 
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2' 
  },
  { 
    name: 'Security', 
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' 
  },
  { 
    name: 'Performance', 
    icon: 'M13 10V3L4 14h7v7l9-11h-7z' 
  },
  { 
    name: 'Bugs', 
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' 
  },
  { 
    name: 'Quality', 
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' 
  },
  { 
    name: 'Best Practices', 
    icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.243.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.567-.386-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' 
  }
]
</script>

<template>
  <section class="bg-[#0a0516] py-20 px-6 border-t border-gray-900">
    <div class="max-w-5xl mx-auto">
      
      <!-- Header Content -->
      <div class="text-center max-w-2xl mx-auto mb-14">
        <h2 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
          Choose your focus
        </h2>
        <p class="text-gray-400 text-base md:text-lg">
          Full review or focus on what matters most to you right now.
        </p>
      </div>

      <!-- Categories Responsive Layout Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <button 
          v-for="item in categories" 
          :key="item.name"
          @click="activeTab = item.name"
          :class="[
            'flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-200 group gap-3',
            activeTab === item.name 
              ? 'bg-[#151227] border-[#423ed8] text-white shadow-lg shadow-[#5350f6]/5' 
              : 'bg-[#12111a] border-gray-900 hover:border-gray-800 text-gray-400 hover:text-white'
          ]"
        >
          <!-- SVG Icon container -->
          <svg 
            :class="[
              'w-5 h-5 transition-colors',
              activeTab === item.name ? 'text-[#5350f6]' : 'text-blue-500 group-hover:text-blue-400'
            ]"
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
          </svg>
          
          <span class="text-sm font-semibold tracking-wide">{{ item.name }}</span>
        </button>
      </div>

    </div>
  </section>
</template>
