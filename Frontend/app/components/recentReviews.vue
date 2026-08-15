<script setup>
const reviews = [
  { id: 1, title: 'TypeScript Controller', lang: 'typescript', date: 'Aug 9, 2026', score: 91, color: 'text-emerald-400' },
  { id: 2, title: 'Python Service', lang: 'python', date: 'Aug 9, 2026', score: 83, color: 'text-emerald-400' },
  { id: 3, title: 'Quick Test', lang: 'javascript', date: 'Aug 9, 2026', score: 88, color: 'text-emerald-400' }
]
</script>

<template>
  <div class="bg-[#13111C] border border-gray-800/80 rounded-xl p-6 flex-1">
    <div class="flex justify-between items-center mb-6">
      <h3 class="font-semibold text-base text-gray-200">Recent Reviews</h3>
      <span class="text-xs text-violet-400 hover:underline cursor-pointer">View all →</span>
    </div>
    
    <div class="space-y-3">
      <div 
        v-for="review in reviews" 
        :key="review.id"
        class="flex items-center justify-between p-4 rounded-xl border border-gray-800/40 bg-[#161420]/50 hover:bg-[#161420] transition-colors"
      >
        <div class="flex items-center gap-4">
          <div class="w-9 h-9 rounded-lg bg-gray-800/40 flex items-center justify-center text-xs font-mono text-gray-400 border border-white/5">
            &lt;/&gt;
          </div>
          <div>
            <h4 class="text-sm font-medium text-gray-200">{{ review.title }}</h4>
            <p class="text-xs text-gray-500 mt-0.5">{{ review.lang }} • {{ review.date }}</p>
          </div>
        </div>
        <div :class="[review.color, 'text-base font-bold font-mono']">{{ review.score }}</div>
      </div>
    </div>
  </div>
</template>
