<template>
  <!-- <NuxtLayout> -->
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-gray-100">Dashboard</h1>
        <p class="text-xs text-gray-500 mt-1">Your code review overview</p>
      </div>
      <NuxtLink to="/new-review" class="bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-lg shadow-violet-600/10 transition-colors flex items-center gap-1.5 self-start sm:self-auto">
        <span class="text-base font-light">+</span> New Review
      </NuxtLink>
    </div>

    <!-- Metrics Grid -->
    <!-- <metricCards class="mb-6" /> -->
     <metrics class="mb-6" />

    <!-- Split Visual Content Layout -->
    <div class="flex flex-col md:flex-row gap-6 items-start">
      <recentReviews />
      <scoreBreakdown />
    </div>
  <!-- </NuxtLayout> -->
</template>

<script setup>
definePageMeta({
    layout: "dashboard"
})
</script>
