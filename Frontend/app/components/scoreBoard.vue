<template>
  <div class="w-full p-4 md:p-8 rounded-2xl bg-[#12131C] text-white border border-[#1E202E] shadow-xl font-sans">
    <!-- Top Section: Circular Score Gauge -->
    <div class="flex flex-col items-center justify-center mb-8">
      <div class="relative w-36 h-36 flex items-center justify-center">
        <!-- SVG Ring -->
        <!-- <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36"> -->
          <!-- Background Track -->
          <!-- <path
            class="text-[#252836]"
            stroke-width="3.5"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          /> -->
          <!-- Progress Stroke -->
          <!-- <path
            class="text-[#10B981] transition-all duration-1000 ease-out"
            stroke-width="3.5"
            :stroke-dasharray="`${review.score}, 100`"
            stroke-linecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg> -->

        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#21262d" stroke-width="8" fill="transparent" />
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              stroke="#34c759" 
              stroke-width="8" 
              fill="transparent"
              :stroke-dasharray="strokeDasharray"
              :stroke-dashoffset="strokeDashoffset"
              stroke-linecap="round"
              class="transition-all duration-1000 ease-out"
            />
          </svg>

        <!-- Center Score Text -->
        <div class="absolute flex flex-col items-center justify-center text-center">
          <span class="text-3xl font-extrabold tracking-tight text-white">{{ review.score }}</span>
          <span class="text-xs text-gray-500 font-medium">/ 100</span>
        </div>
      </div>

      <!-- Label -->
      <span class="mt-4 text-base font-semibold text-gray-300">Overall Score</span>
    </div>

    <!-- Bottom Metrics Row -->
    <div class="grid grid-cols-5 gap-2 text-center pt-2">
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold text-[#0079ff]">{{ review.qualityScore }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Quality</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold text-[#ff003a]">{{ review.securityScore }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Security</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold text-[#ff6e00]">{{ review.performanceScore }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Performance</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold text-[#0079ff]">{{ review.maintainability }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Maintainability</span>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-2xl font-bold text-[#00ce52]">{{ review.correctness }}</span>
        <span class="text-xs font-medium text-gray-400 mt-1 truncate w-full">Correctness</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const prop = defineProps({
    review: {
        type: Object,
        required: true
    }
})

const radius = 40
const strokeDasharray = computed(() => 2 * Math.PI * radius)
const strokeDashoffset = computed(() => {
    const progress = prop.review.score / 100
    return strokeDasharray.value * (1 - progress)
})

</script>