<script setup>
const metrics = [
  { title: 'TOTAL REVIEWS', value: '3', icon: '</>', color: 'text-violet-400', bg: 'bg-violet-500/5' },
  { title: 'AVERAGE SCORE', value: '87', icon: '📊', color: 'text-emerald-400', bg: 'bg-emerald-500/5' },
  { title: 'ISSUES FOUND', value: '12', icon: '⚠️', color: 'text-amber-400', bg: 'bg-amber-500/5' },
  { title: 'CRITICAL ISSUES', value: '3', icon: '🛡️', color: 'text-rose-400', bg: 'bg-rose-500/5' }
]
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <div 
      v-for="item in metrics" 
      :key="item.title"
      class="bg-[#13111C] border border-gray-800/80 rounded-xl p-5 flex flex-col justify-between h-32 relative overflow-hidden"
    >
      <div class="flex justify-between items-start">
        <span class="text-xs font-semibold tracking-wider text-gray-500">{{ item.title }}</span>
        <span :class="[item.color, item.bg, 'w-7 h-7 flex items-center justify-center rounded-lg text-xs font-mono border border-white/5']">
          {{ item.icon }}
        </span>
      </div>
      <div class="text-3xl font-bold tracking-tight text-gray-200">{{ item.value }}</div>
    </div>
  </div>
</template>
