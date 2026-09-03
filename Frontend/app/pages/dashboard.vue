<template>
<div>
  <div v-if="isLoading || !reviews" class="flex flex-col items-center justify-center min-h-100 text-gray-400">
    <div class="animate-pulse font-medium">Loading reviews details...</div>
  </div>
  <div v-else>
      <div
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
    >
      <div>
        <h1 class="text-xl font-black text-gray-100 md:text-3xl">Dashboard</h1>
        <p class="text-gray-500 mt-1">
          Your code review overview
        </p>
      </div>
      <NuxtLink
        to="/new-review"
        class="bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-lg shadow-violet-600/10 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
      >
        <span class="text-base font-light"><Plus :size="16" /></span> New Review
      </NuxtLink>
    </div>

  
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <metrics   
      :reviews="reviews"
      metric="Total Reviews"
      :icon="Code"
      color="blue"
    />
    <metrics     
      :reviews="reviews"
      metric="Average Score"
      :icon="ChartColumn"
      color="green"
    />
    <metrics   
      :reviews="reviews"
      metric="Issues Found"
      :icon="TriangleAlert"
      color="orange"
    />
    <metrics      
      :reviews="reviews"
      metric="critical Issues"
      :icon="Shield"
      color="red"
    />
  </div> 

  <div class="flex flex-col md:flex-row gap-6 items-start">
    <recentReviews :reviews="reviews" :isLoading="isLoading" />
    <scoreBreakdown :reviews="reviews" />
  </div>
  </div>
</div>
</template>

<script setup>
definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

useSeoMeta({
  title: 'Dashboard - Code Review Overview',
  description: 'View your overall code review metrics, critical issues score, and recent review history.'
});

import { Code } from "@lucide/vue";
import { ChartColumn } from "@lucide/vue";
import { Shield } from "@lucide/vue";
import { TriangleAlert } from "@lucide/vue";
import { Plus } from "@lucide/vue";

import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";
const reviewStore = useReviewStore();
const { reviews, isLoading } = storeToRefs(reviewStore);

</script>
