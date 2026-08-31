<template>
  <div
    class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
  >
    <div>
      <h1 class="text-3xl font-black text-gray-100">Dashboard</h1>
      <p class="text-gray-500 mt-1">Your code review overview</p>
    </div>
    <NuxtLink
      to="/new-review"
      class="bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-lg shadow-violet-600/10 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
    >
      <span class="text-base font-light"><Plus :size="16" /></span> New Review
    </NuxtLink>
  </div>

  <!-- Metrics Grid -->
  <!-- <metricCards class="mb-6" /> -->
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <metrics
      class="mb-6"
      :reviews="reviews"
      metric="Total Reviews"
      :icon="Code"
      color="blue"
    />
    <metrics
      class="mb-6"
      :reviews="reviews"
      metric="Average Score"
      :icon="ChartColumn"
      color="green"
    />
    <metrics
      class="mb-6"
      :reviews="reviews"
      metric="Issues Found"
      :icon="TriangleAlert"
      color="orange"
    />
    <metrics
      class="mb-6"
      :reviews="reviews"
      metric="critical issues"
      :icon="Shield"
      color="red"
    />
  </div>

  <!-- Split Visual Content Layout -->
  <div class="flex flex-col md:flex-row gap-6 items-start">
    <recentReviews :reviews="reviews" />
    <scoreBreakdown :reviews="reviews" />
  </div>
</template>

<script setup>
definePageMeta({
  layout: "dashboard",
  // middleware: "auth",
});

import { Code } from "@lucide/vue";
import { ChartColumn } from "@lucide/vue";
import { Shield } from "@lucide/vue";
import { TriangleAlert } from "@lucide/vue";
import { Plus } from "@lucide/vue";

import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";
const reviewStore = useReviewStore();
const { reviews } = storeToRefs(reviewStore);


</script>
