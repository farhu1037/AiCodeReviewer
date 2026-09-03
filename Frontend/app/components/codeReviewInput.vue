<script setup lang="ts">
import { CodeEditor } from 'monaco-editor-vue3';

defineProps({
  errors: Object
})

const code = defineModel<string>("code");
const language = defineModel<string>("language");
const description = defineModel<string>("description");
const title = defineModel<string>("title");

const emit = defineEmits(["analyze"])
function handleAnalyze() {
  emit("analyze")
}

const editorOptions = {
  fontSize: 14,
  minimap: { enabled: false },
  automaticLayout: true,
  scrollBeyondLastLine: false,
  
};
</script>

<template>
  <div class="space-y-4">
    <!-- Header Controls -->
    <div class="flex gap-4">
      <div class="flex-1">
        <label class="block text-xs font-medium text-gray-400 mb-1.5">Title</label>
        <input 
          v-model="title"
          type="text" 
          placeholder="e.g., Authentication Controller" 
          class="w-full bg-[#16161a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors"
        />
        <span v-if="errors?.title" class="text-red-500 text-xs">{{ errors?.title }}</span>
      </div>
      <div class="w-36">
        <label class="block text-xs font-medium text-gray-400 mb-1.5">Language</label>
        <select v-model="language" class="w-full bg-[#16161a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:border-indigo-500 transition-colors appearance-none cursor-pointer">
          <option value="javascript" selected>Javascript</option>
          <option value="python">Python</option>
          <option value="typescript">TypeScript</option>
        </select>
      </div>
    </div>


    <div>
      <div>
      <label class="block font-medium text-gray-400 mb-1.5">Code</label>
      <div class="w-full h-96 border border-gray-900 rounded-md">
      <ClientOnly>
           <CodeEditor v-model:value="code" :lang="language" theme="vs-dark" :options="editorOptions" class="w-full h-full"/>
          </ClientOnly>
        </div> 
      <span v-if="errors?.code" class="text-red-500 text-xs">{{ errors?.code }}</span>
    </div>
    </div> 

    <!-- Context Textarea -->
    <div>
      <label class="block text-xs font-medium text-gray-400 mb-1.5">Description</label>
      <textarea 
        v-model="description"
        rows="3"
        placeholder="Describe what this code does or any specific concerns..." 
        class="w-full bg-[#16161a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
      />
      <span v-if="errors?.description" class="text-red-500 text-xs">{{ errors?.description }}</span>
    </div>

    <!-- Analyze Button -->
    <button @click="handleAnalyze" class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors group">
      Analyze Code
      <span class="transform group-hover:translate-x-0.5 transition-transform">→</span>
    </button>
  </div>
</template>
