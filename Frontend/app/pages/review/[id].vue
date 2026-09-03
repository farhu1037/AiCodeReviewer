<template>
  <div>
    <div v-if="isLoading || !result" class="flex flex-col items-center justify-center min-h-100 text-gray-400">
      <div class="animate-pulse font-medium">Loading review details...</div>
    </div>
    <div v-else class="space-y-8">
      <!-- modal -->
      <div v-if="isDelete" @click.self="isDelete = false" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 rounded-lg">
      <div class="bg-[#12121D] p-6 rounded-lg border border-gray-800/60 transition-all">
        <p class="text-white">Are you sure to delete this review?</p>
        <div class="text-white flex justify-between items-center mt-2">
          <button @click="isDelete = false">Cancel</button>
          <button @click="handleDeleteReview(result._id)">Delete</button>
        </div>
      </div>
    </div>

      <div>
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div @click="navigateTo('/history')" class="cursor-pointer">
            <div class="flex items-center gap-x-3"> 
              <ArrowLeft />
              <div>
              <div class="text-xl font-semibold text-gray-100">{{ result.title }}</div>
            <div class="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
              <span class="text-[10px] md:text-xs capitalize">{{ result.language }}</span> •
              <span>{{ formatDate(result.createdAt) }}</span>
            </div>
            </div>
          </div>
          </div>
          <div class="flex gap-2">
            <button @click="CopyCode(result.code)" :class="{'border border-green-500 text-green-500': isCopy}" class="px-3 py-2 text-sm  text-gray-300 cursor-pointer border border-gray-800 rounded-md flex items-center gap-1"><Check v-if="isCopy" :size="18" class="shrink-0" /> <Copy v-else :size="18" class="shrink-0" /> {{ isCopy ? 'Copied' : 'Copy' }}</button>
            <button @click="isDelete = true" class="px-3 py-2 text-sm text-red-500 border border-gray-800 rounded-md flex items-center gap-1"><Trash2 :size="18" class="shrink-0" /> Delete</button>
          </div>
        </div> 
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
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
  </div>
</template>

<script setup>
import { ArrowLeft, Copy, Trash2, Check } from "@lucide/vue";
import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";

import { formatDate } from "~/utils/formatDate.ts";

const reviewStore = useReviewStore();
const { result, isLoading } = storeToRefs(reviewStore);

const isDelete = ref(false);
const isCopy = ref(false)

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const route = useRoute();
const { id } = route.params;

const { getReviewById, handleRemoveReview } = useReview();

async function handleDeleteReview(id){
  await handleRemoveReview(id);
  navigateTo("/history");
}

async function CopyCode(code) {
  try {
    await navigator.clipboard.writeText(code);
    console.log("Code copied");
    isCopy.value = true;
    setTimeout(() => {
      isCopy.value = false;
    }, 3000);
  } catch (error) {
    console.error("Failed to copy code:", error);
  }
}

onMounted(async () => {
   await getReviewById(id);
});

onUnmounted(() => {
   reviewStore.resetReview();
});
</script>
