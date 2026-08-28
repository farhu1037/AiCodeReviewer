<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl text-gray-200 font-sans">
    
    <!-- Strengths Card -->
    <div class="p-6 rounded-2xl bg-[#12131C] border border-[#1E202E] shadow-xl flex flex-col gap-4">
      <!-- Title Header -->
      <div class="flex items-center gap-2.5">
        <svg class="w-5 h-5 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="text-lg font-bold text-[#10B981]">Strengths</h3>
      </div>

      <!-- List -->
      <ul class="space-y-3 pl-1">
        <li v-for="(item, index) in result.codeReview.strengths" :key="index" class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-2 shrink-0"></span>
          <span class="text-gray-300 leading-snug">{{ item }}</span>
        </li>
      </ul>
    </div>

    <!-- Recommendations Card -->
    <div class="p-6 rounded-2xl bg-[#12131C] border border-[#1E202E] shadow-xl flex flex-col gap-4">
      <!-- Title Header -->
      <div class="flex items-center gap-2.5">
        <svg class="w-5 h-5 text-[#F59E0B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <h3 class="text-lg font-bold text-[#F59E0B]">Recommendations</h3>
      </div>

      <!-- List -->
      <ul class="space-y-3 pl-1">
        <li v-for="(item, index) in result.codeReview.recommendations" :key="index" class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 shrink-0"></span>
          <span class="text-gray-300 leading-snug">{{ item }}</span>
        </li>
      </ul>
    </div>

  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useReviewStore } from '~/stores/review.store';

const reviewStore = useReviewStore();
const { result } = storeToRefs(reviewStore);  
</script>