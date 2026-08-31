<template>
  <div>
    <ClientOnly>
      <div>
        <label class="block text-xs font-medium text-gray-400 mb-1.5">Code</label>
        <div class="w-full h-96">
          <CodeEditor v-model:value="code" :lang="language" theme="vs-dark" :options="editorOptions" class="w-full h-full"/>
        </div> 
      </div>
    </ClientOnly>
  </div> 
</template>

<script setup lang="ts">
import { CodeEditor } from 'monaco-editor-vue3';

const code = defineModel<string>("code");
const language = defineModel<string>("language");

const editorOptions = {
  fontSize: 14,
  minimap: { enabled: false },
  automaticLayout: true,
  scrollBeyondLastLine: false,
  readOnly: true,
};
</script>