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

    <div class="space-y-3">
      <div
        v-for="review in reviews.reviews"
        :key="review._id"
        class="flex items-center justify-between p-4 rounded-xl border border-gray-800/40 bg-[#161420]/50 hover:bg-[#161420] transition-colors"
      >
        <div class="flex items-center gap-4">
          <div
            class="w-14 h-14 rounded-lg flex items-center justify-center text-lg text-green-400 border border-green-400 bg-green-300/20"
          >
            {{ review.score }}
          </div>
          <div>
            <h4 class="font-medium text-gray-200">{{ review.title }}</h4>
            <p class="text-xs text-gray-500 mt-0.5">
              <span class="capitalize">{{ review.language }}</span> •
              {{ formatDate(review.createdAt) }}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <button            
            @click="handleViewReview(review._id)"
            class="text-sm text-blue-600 cursor-pointer"
            >view</button
          >
          <Trash2
            color="gray"
            :size="15"
            class="cursor-pointer"
            @click="handleRemoveReview(review._id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "dashboard",
});

import { formatDate } from "~/utils/formatDate.ts";

import { Plus, Trash2 } from "@lucide/vue";

import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";
const reviewStore = useReviewStore();
const { reviews } = storeToRefs(reviewStore);

const { handleRemoveReview, getReviewById  } = useReview();

const handleViewReview = async (id) => {
    await getReviewById(id);
    navigateTo(`/review/${id}`);
}


</script>