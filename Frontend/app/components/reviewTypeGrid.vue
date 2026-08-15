<script setup>
const selectedType = ref('full')

const reviewTypes = [
  { id: 'full', name: 'Full Review', desc: 'Comprehensive analysis', icon: '📝' },
  { id: 'security', name: 'Security', desc: 'Focus on vulnerabilities', icon: '🛡️' },
  { id: 'performance', name: 'Performance', desc: 'Speed & efficiency', icon: '⚡' },
  { id: 'bugs', name: 'Bugs', desc: 'Logic & error detection', icon: '🪲' },
  { id: 'quality', name: 'Quality', desc: 'Readability & structure', icon: '💎' },
  { id: 'practices', name: 'Best Practices', desc: 'Industry standards', icon: '🌟' }
]
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
    <div 
      v-for="type in reviewTypes" 
      :key="type.id"
      @click="selectedType = type.id"
      :class="[
        selectedType === type.id 
          ? 'border-violet-500/80 bg-violet-500/5' 
          : 'border-gray-800/80 bg-[#13111C] hover:border-gray-700/60',
        'border rounded-xl p-4 cursor-pointer transition-all '
      ]"
    >
      <div 
        :class="[
          selectedType === type.id ? 'bg-violet-500/10 text-violet-400' : 'bg-gray-800/40 text-gray-400',
          'w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 border border-white/5'
        ]"
      >
        {{ type.icon }}
      </div>
      <div>
        <h4 class="text-sm font-semibold text-gray-200">{{ type.name }}</h4>
        <p class="text-xs text-gray-500 mt-1 leading-relaxed">{{ type.desc }}</p>
      </div>
    </div>
  </div>
</template>
