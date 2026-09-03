<template>
  <div>

    <div
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
    >
      <div>
        <h1 class="text-2xl font-black text-gray-100">Review History</h1>
        <p class="text-gray-500 mt-1">
          Browse and manage your past code reviews
        </p>
      </div>
      <NuxtLink
        to="/new-review"
        class="bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-lg shadow-violet-600/10 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
      >
        <span class="text-base font-light"><Plus :size="16" /></span> New Review
      </NuxtLink>
    </div>

    <div>
      <div v-if="reviews.length > 0" class="space-y-3">
      <div
        v-for="review in reviews"
        :key="review._id"
        class="flex items-center justify-between p-4 rounded-xl border border-gray-800/40 bg-[#161420]/50 hover:bg-[#161420] transition-colors"
      >
      
      <div v-if="isDelete" @click.self="isDelete = false" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 rounded-lg" role="dialog" aria-modal="true" aria-labelledby="delete-dialog-title">
      <div class="bg-[#12121D] p-6 rounded-lg border border-gray-800/60 transition-all">
        <p id="delete-dialog-title" class="text-white">Are you sure you want to delete this review?</p>
        <div class="text-white flex justify-between items-center mt-4">
          <button @click="isDelete = false" class="px-4 py-1.5 rounded text-gray-300 hover:bg-gray-800 transition-colors">Cancel</button>
          <button @click="removeReview(review._id)" class="px-4 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white transition-colors">Delete</button>
        </div>
      </div>
    </div>

        <div class="flex items-center gap-4">
          <div
            class="w-10 h-10 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center text-sm sm:text-lg text-green-400 border border-green-400 bg-green-300/20"
          >
            {{ review.score }}
          </div>
          <div>
            <h4 class="font-medium text-gray-200 truncate max-w-44 sm:overflow-visible sm:whitespace-normal sm:max-w-full sm:text-clip">{{ review.title }}</h4>
            <p class="text-xs text-gray-500 mt-0.5">
              <span class="capitalize">{{ review.language }}</span> •
              {{ formatDate(review.createdAt) }}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-x-2 sm:gap-x-4">
          <button            
            @click="handleViewReview(review._id)"
            class="text-sm text-blue-600 cursor-pointer"
            >view</button
          >
          <Trash2
            color="gray"
            :size="15"
            class="cursor-pointer"
            @click="isDelete=true"
          />
        </div>
      </div>
    </div>
    <div v-else>
      <p class="text-gray-500 text-center">No reviews found</p>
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
  title: 'Review History - AI Code Reviewer',
  description: 'Browse, view, and manage your past automated code reviews.'
});

import { formatDate } from "~/utils/formatDate.ts";

import { Plus, Trash2 } from "@lucide/vue";

import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";

const isDelete = ref(false);
const reviewStore = useReviewStore();
const { reviews } = storeToRefs(reviewStore);

const { handleRemoveReview, getReviewById  } = useReview();

const removeReview = async (id) => {
  await handleRemoveReview(id);
  isDelete.value = false;
}

const handleViewReview = async (id) => {
    await getReviewById(id);
    navigateTo(`/review/${id}`);
}


</script>