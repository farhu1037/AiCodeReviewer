<script setup>
import { DivideSquare } from '@lucide/vue';

defineProps({
  reviews: Object,
  metric: String,
  icon: Function,
  color: String
});
</script>

<template>
  <div
    class="bg-[#13111C] border border-gray-800/80 rounded-xl px-4 py-4 flex flex-col justify-between h-32 relative overflow-hidden mb-2 md:mb-4"
  >
    <div class="flex items-center justify-between gap-x-2">
      <p
        class="text-xs font-semibold tracking-wider text-gray-500 uppercase"
        >{{ metric }}</p
      >
      <div
        :class="[
          'w-7 h-7 flex items-center justify-center rounded-lg text-xs font-mono border border-white/5',
        ]"
      >
        <component :is="icon" :size="20" :color="color" />
    </div>
    </div>
    <div class="text-3xl font-bold tracking-tight text-gray-200">
      {{
        metric === "Total Reviews"
          ? reviews?.length || 0
          : metric === "Average Score"
            ? (
                reviews?.reduce(
                  (acc, review) => acc + (review.score || 0),
                  0,
                ) / (reviews?.length || 1) || 0
              ).toFixed(0)
            : metric === "Issues Found"
              ? reviews?.reduce(
                  (acc, review) => acc + (review.issues?.length || 0),
                  0,
                ) || 0
              : metric?.toLowerCase().includes("critical")
                ? reviews?.reduce(
                    (acc, review) =>
                      acc +
                      (review.issues?.filter(
                        (issue) => issue.severity === "critical",
                      ).length || 0),
                    0,
                  ) || 0 
                : 0 
      }}
    </div>
  </div>
</template>
