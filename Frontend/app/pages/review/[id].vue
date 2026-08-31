<template>
  <div>
    <div v-if="isLoading || !result" class="flex flex-col items-center justify-center min-h-100 text-gray-400">
      <div class="animate-pulse font-medium">Loading review details...</div>
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <ClientOnly>
        <editor v-model:code="result.code" v-model:language="result.language" />
      </ClientOnly>
      <div class="space-y-6">
        <scoreBoard :review="result" />
        <AIsuggestions :review="result" />
        <IssuesList :review="result" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";

const reviewStore = useReviewStore();
const { result, isLoading } = storeToRefs(reviewStore);

definePageMeta({
  layout: "dashboard",
});

const route = useRoute();
const { id } = route.params;

const { getReviewById } = useReview();

onMounted(async () => {
   await getReviewById(id);
});
</script>
