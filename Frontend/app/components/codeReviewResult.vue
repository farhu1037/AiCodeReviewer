<template>
  <div>
  <div v-if="isLoading" class="flex flex-col items-center justify-center min-h-100 text-gray-400">
    <div class="animate-pulse font-medium">Loading reviews details...</div>
  </div>
  <div v-else>
    <div v-if="!result" class="bg-[#16161a]/40 border border-gray-800 rounded-xl flex flex-col items-center justify-center p-8 min-h-125 h-full text-center">
    <!-- Visual Anchor Code Icon -->
    <div class="text-gray-700 mb-4">
      <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    </div>
    
    <!-- Info Text -->
    <h3 class="text-sm font-semibold text-gray-300 mb-1">Results will appear here</h3>
    <p class="text-xs text-gray-500 max-w-xs leading-relaxed">
      Paste your code, choose a review type, and click "Analyze Code" to get detailed feedback.
    </p>
  </div>

  <div v-else class="space-y-6">
    <scoreBoard :review="result" />
    <AIsuggestions :review="result" />
    <IssuesList :review="result" />
  </div>
  </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useReviewStore } from '~/stores/review.store';

const reviewStore = useReviewStore();
const { result, isLoading } = storeToRefs(reviewStore);  
</script>
