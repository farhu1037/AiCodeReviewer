<script setup lang="ts">
import { CodeEditor } from 'monaco-editor-vue3';

const code = ref("")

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
        <label class="block text-xs font-medium text-gray-400 mb-1.5">Title (optional)</label>
        <input 
          type="text" 
          placeholder="e.g., Authentication Controller" 
          class="w-full bg-[#16161a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>
      <div class="w-36">
        <label class="block text-xs font-medium text-gray-400 mb-1.5">Language</label>
        <select class="w-full bg-[#16161a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:border-indigo-500 transition-colors appearance-none cursor-pointer">
          <option>Javascript</option>
          <option>Python</option>
          <option>TypeScript</option>
        </select>
      </div>
    </div>


    <div>
     <ClientOnly>
      
    <div>
      <label class="block text-xs font-medium text-gray-400 mb-1.5">Code</label>
      <div class="w-full h-96">
           <CodeEditor v-model="code" lang="typescript" theme="vs-dark" :options="editorOptions" class="w-full h-full"/>
       </div> 
    </div>
     </ClientOnly>
    </div> 

    <!-- Context Textarea -->
    <div>
      <label class="block text-xs font-medium text-gray-400 mb-1.5">Context / Description (optional)</label>
      <textarea 
        rows="3"
        placeholder="Describe what this code does or any specific concerns..." 
        class="w-full bg-[#16161a] border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
      />
    </div>

    <!-- Analyze Button -->
    <button class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors group">
      Analyze Code
      <span class="transform group-hover:translate-x-0.5 transition-transform">→</span>
    </button>
  </div>
</template>
