<template>
  <div class="w-full p-5 rounded-xl bg-[#12131C] border border-[#1E202E] shadow-md hover:border-[#2A2D40] transition-colors">
    <div class="flex items-start justify-between gap-4">
      
      <div class="flex items-start gap-3.5">
        <!-- Icon (Info / Warning) -->
        <div class="mt-0.5 shrink-0">
          <!-- Info Icon for Low -->
          <svg v-if="issue.severity === 'low'" class="w-5 h-5 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <!-- Warning Icon for Medium / High -->
          <svg v-else class="w-5 h-5 text-[#F59E0B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <!-- Content Stack -->
        <div>
          <!-- Header Line: Title + Badge + Category + Line Number -->
          <div class="flex items-center flex-wrap gap-2.5">
            <h4 class="text-base font-bold text-white tracking-tight">{{ issue.title }}</h4>
            
            <!-- Dynamic Severity Badge -->
            <span 
              class="px-2 py-0.5 text-xs font-medium rounded border capitalize"
              :class="severityClasses"
            >
              {{ issue.severity }}
            </span>

            <!-- Category -->
            <span class="text-sm font-semibold text-[#6366F1]">{{ issue.issueCategory }}</span>

            <!-- Line Number -->
            <span class="text-sm font-normal text-gray-500">Line {{ issue.issueLine }}</span>
          </div>

          <!-- Description -->
          <p class="mt-2 text-sm text-gray-400 font-normal leading-relaxed">
            {{ issue.description }}
          </p>
        </div>
      </div>

      <!-- Expand Chevron -->
      <button class="text-gray-500 hover:text-gray-300 transition-colors p-1" aria-label="Toggle details">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  issue: {
    type: Object,
    required: true
  }
})

const severityClasses = computed(() => {
  switch (props.issue.severity) {
    case 'low':
      return 'bg-[#1E293B] text-[#60A5FA] border-[#1D4ED8]/30'
    case 'medium':
      return 'bg-[#271E1A] text-[#F59E0B] border-[#B45309]/30'
    case 'high':
      return 'bg-[#2A1A1A] text-[#EF4444] border-[#B91C1C]/30'
    default:
      return 'bg-gray-800 text-gray-300 border-gray-700'
  }
})
</script>