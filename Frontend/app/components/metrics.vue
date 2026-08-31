<script setup>
defineProps({
  reviews: Object,
  metric: String,
  icon: Function,
  color: String
});
</script>

<template>
  <div
    class="bg-[#13111C] border border-gray-800/80 rounded-xl p-5 flex flex-col justify-between h-32 relative overflow-hidden"
  >
    <div class="flex justify-between items-start">
      <span
        class="text-xs font-semibold tracking-wider text-gray-500 uppercase"
        >{{ metric }}</span
      >
      <span
        :class="[
          'w-7 h-7 flex items-center justify-center rounded-lg text-xs font-mono border border-white/5',
        ]"
      >
        <component :is="icon" :size="20" :color="color" />
      </span>
    </div>
    <div class="text-3xl font-bold tracking-tight text-gray-200">
      {{
        metric === "Total Reviews"
          ? reviews?.reviews?.length || 0
          : metric === "Average Score"
            ? (
                reviews?.reviews?.reduce(
                  (acc, review) => acc + review.score,
                  0,
                ) / reviews?.reviews?.length || 0
              ).toFixed(0)
            : metric === "Issues Found"
              ? reviews?.reviews?.reduce(
                  (acc, review) => acc + review.issues.length,
                  0,
                ) || 0
              : metric === "Critical Issues"
                ? reviews?.reviews?.reduce(
                    (acc, review) =>
                      acc +
                      review.issues.filter(
                        (issue) => issue.severity === "critical",
                      ).length,
                    0,
                  ) || 0
                : 0 
      }}
    </div>
  </div>
</template>
