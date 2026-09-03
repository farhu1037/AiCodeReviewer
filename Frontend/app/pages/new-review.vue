<template>
  <div>
    
    <div
      v-if="errorMsg"
      role="alert"
      :class="{ 'opacity-100 left-0': errorMsg }"
      class="text-red-400 text-center font-medium absolute -top-16 left-0 right-0 z-50 bg-[#1e102a] border border-red-800/60 rounded-md p-3 transition-opacity duration-300 shadow-lg"
    >
      {{ errorMsg }}
    </div>
    <!-- Section Action Title Block Header -->
    <div class="mb-8">
      <h1 class="text-xl font-bold tracking-tight text-gray-100 md:text-3xl">Code Review</h1>
      <p class=" text-gray-500 mt-1">Paste your code and get an instant AI-powered review</p>
    </div>

    <!-- Layout Form Sub-sections Blocks -->
    <div>
      <!-- Grid Selection Types -->
      <!-- <ReviewTypeGrid /> -->

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <!-- Left Side Input -->
        <codeReviewInput 
        :errors="errors"
        v-model:code="code"
        v-model:language="language" 
        v-model:description="description"
        v-model:title="title"
        @analyze="handleSubmit"
        />
        
        <!-- Right Side Output -->
        <codeReviewResult />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useReviewStore } from "~/stores/review.store.ts";
import { reviewSchema } from '~/validations/schema.validations.ts';

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

useSeoMeta({
  title: 'New Code Review - AI Code Reviewer',
  description: 'Submit your code snippet for automated AI quality checks, performance tips, and security vulnerability analysis.'
});

const reviewStore = useReviewStore();
const { handleReview } = useReview()
const title = ref("JS Code");
const code = ref("");
const language = ref('javascript')
const reviewType = ref('full')
const description = ref('This is javascript code')
const errors = ref({})
const errorMsg = ref(null);

onMounted(() => {
  reviewStore.resetReview();
});

const handleSubmit = async () => {
  errors.value = {};

  const validated = reviewSchema.safeParse({title: title.value, code: code.value, language: language.value, description: description.value})

  if(!validated.success) {
    for (const issue of validated.error.issues) {
      errors.value[issue.path[0]] = issue.message
    }
    return
  }

    const res = await handleReview({ code: code.value, language: language.value, reviewType: reviewType.value.toLowerCase(), description: description.value, title: title.value })
    if (res?.success) {
      title.value = ""
      description.value = ""
      code.value = ""
      language.value = "javascript"
      reviewType.value = "full"
    }else {
      errorMsg.value = res?.message || "Failed to create review"
    }
    console.log(res);
}

</script>
