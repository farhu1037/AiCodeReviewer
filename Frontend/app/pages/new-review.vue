<template>
  <div>
    <!-- Section Action Title Block Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold tracking-tight text-gray-100">Code Review</h1>
      <p class="text-xs text-gray-500 mt-1">Paste your code and get an instant AI-powered review</p>
    </div>

    <!-- Layout Form Sub-sections Blocks -->
    <div class="max-w-7xl">
      <!-- Grid Selection Types -->
      <ReviewTypeGrid />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <!-- Left Side Input -->
        <codeReviewInput 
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
definePageMeta({
  layout: "dashboard",
  middleware: "auth"
})


const { handleReview } = useReview()
const title = ref("JS Code");
const code = ref("");
const language = ref('javascript')
const reviewType = ref('full')
const description = ref('This is javascript code')

const handleSubmit = async () => {
    const response = await handleReview({ code: code.value, language: language.value, reviewType: reviewType.value.toLowerCase(), description: description.value, title: title.value })
    console.log(response);
}

</script>
