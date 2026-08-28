<template>
  <div class="w-full max-w-4xl space-y-4 font-sans text-gray-200">
    <!-- Header Count -->
    <h3 class="text-lg font-bold text-white tracking-wide">
      Issues ({{ result.codeReview.issues.length }})
    </h3>

    <!-- Reusable Items Loop -->
    <div class="space-y-3">
      <IssueItem 
        v-for="issue in result.codeReview.issues" 
        :issue="issue" 
      />
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useReviewStore } from '~/stores/review.store';

const reviewStore = useReviewStore();
const { result } = storeToRefs(reviewStore);  
</script>