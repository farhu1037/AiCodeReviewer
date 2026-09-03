<template>
  <div class="w-full md:w-80 flex flex-col gap-4 mt-2 md:mt-4">
    <!-- Radial Average Score Ring -->
    <div
      class="bg-[#13111C] border border-gray-800/80 rounded-xl p-6 flex flex-col items-center justify-center text-center "
    >
      <h3
        class="font-semibold text-sm text-gray-300 self-start mb-4 w-full text-center md:text-left"
      >
        Average Score
      </h3>
      <div class="relative w-36 h-36 flex items-center justify-center">
        <!-- SVG Ring Track -->
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#1F1D2C"
            stroke-width="8"
            fill="transparent"
          />
          <circle
          :style="{ transition: 'stroke-dashoffset 0.8s ease' }"
            cx="50"
            cy="50"
            r="40"
            stroke="#10B981"
            stroke-width="8"
            fill="transparent"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="strokeDashoffset"
            stroke-linecap="round"
          />
        </svg>
        <div class="absolute flex flex-col items-center">
          <span class="text-3xl font-extrabold tracking-tight text-gray-100">{{
            averageScore
          }}</span>
          <span
            class="text-[10px] text-gray-500 font-semibold tracking-wider mt-0.5"
            >/ 100</span
          >
        </div>
      </div>
    </div>

    <!-- Languages Breakdown List -->
    <div class="bg-[#13111C] border border-gray-800/80 rounded-xl p-4 mt-2 md:mt-4 sm:p-6">
      <h3
        class="font-semibold text-sm text-gray-300 mb-4 flex items-center gap-1.5"
      >
        <span class="text-xs"><TrendingUp color="blue"/></span> Languages
      </h3>
      <div v-if="languageStats.length > 0" class="space-y-2">
        <div
        v-for="language in languageStats"
  :key="language.language"
          class="flex items-center justify-between p-3 rounded-lg bg-[#161420]/50 border border-gray-800/30"
        >
          <div>
            <div class="text-xs font-semibold text-gray-200">{{ language.language }}</div>
            <div class="text-[10px] text-gray-500 mt-0.5">{{ language.count }} {{ language.count === 1 ? "review" : "reviews" }}</div>
          </div>
          <span
            class="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 px-2 py-1 rounded"
            >{{ language.avgScore }}</span
          >
        </div>
      </div>
      <div v-else>
        <p class="text-gray-500 text-center">No reviews found</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { TrendingUp } from '@lucide/vue';

const props = defineProps({
  reviews: Object,
});

const averageScore = computed(() => {
  const scores = props.reviews ?? [];

  if (!scores.length) return 0;

  return Math.round(
    scores.reduce((acc, review) => acc + review.score, 0) / scores.length
  );
});

const circumference = 251.2;

const strokeDashoffset = computed(() => {
  return circumference - (averageScore.value / 100) * circumference;
});

// Group reviews by language
const languageStats = computed(() => {
  const reviews = props.reviews ?? [];

  const grouped = {};

  reviews.forEach((review) => {
    if (!grouped[review.language]) {
      grouped[review.language] = 0;
    }

    grouped[review.language]++;
  });

  const avgScore = reviews.reduce((acc, review) => acc + review.score, 0) / reviews.length;

  return Object.entries(grouped).map(([language, count]) => ({
    language,
    count,
    avgScore,
  }));
});

</script>