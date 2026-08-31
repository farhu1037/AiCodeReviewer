<template>
  <div class="w-full max-w-4xl space-y-4 font-sans text-gray-200">
    <!-- Header Count -->
    <h3 class="text-lg font-bold text-white tracking-wide">
      Issues ({{ review.issues.length }})
    </h3>

    <!-- Reusable Items Loop -->
    <div class="space-y-3">
      <IssueItem 
        v-for="issue in review.issues" 
        :issue="issue" 
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  review: {
    type: Object,
    required: true
  }
})
</script>