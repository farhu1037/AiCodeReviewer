<!-- layouts/auth.vue -->
<template>
  <div class="py-8">
    <!-- Optional: Add a shared back-to-home link or logo above the forms -->
    <div class="flex items-center justify-center my-8">
        <NuxtLink to="/" class="flex items-center space-x-2">
      <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-[#5350f6] text-white font-mono font-bold text-lg">
        &lt;/&gt;
      </div>
      <span class="text-white font-bold text-2xl tracking-wide">CodeLens</span>
    </NuxtLink>
    </div>

    <!-- This is where your login or register page content will inject -->
    <slot />
  </div>
</template>
