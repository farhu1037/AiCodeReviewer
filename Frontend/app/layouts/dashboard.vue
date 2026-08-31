<script setup lang="ts">
import { RotateCcwClock, LayoutDashboard, Scale, LogOut } from '@lucide/vue';
const { handleLogout } = useAuth(); 

const logoutUser = async () => {
  await handleLogout()
  navigateTo("/login")
}

import { useAuthStore } from "~/stores/auth.store.ts";
const authStore = useAuthStore();

const { getAllReviews } = useReview();

onMounted(async () => {
    if(!authStore.user) {
        await authStore.initialize();
    }
    await getAllReviews();
});
</script>

<template>
  <div class="min-h-screen bg-[#0B0A11] text-gray-100 font-sans px-4 sm:px-8">
    <!-- Sticky Navbar -->
    <header class="sticky top-0 z-50 bg-[#0B0A11]/80 backdrop-blur-md border-b border-gray-800/60 px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2 text-violet-400 font-semibold text-lg">
          <span class="text-xl">&lt;/&gt;</span>
          <span>CodeLens</span>
        </div>
        
        <!-- Navigation Links (Static) -->
        <nav class="flex items-center gap-6 text-sm text-gray-400">
          <NuxtLink to="/dashboard" class="flex items-center gap-1 text-violet-400 bg-violet-500/10 px-3 py-1.5 rounded-lg cursor-pointer">
            <span class="text-xs"><LayoutDashboard :size="18" /></span> Dashboard
          </NuxtLink>
          <NuxtLink to="/new-review" class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs">&lt;/&gt;</span> New Review
          </NuxtLink>
          <NuxtLink to="/history" class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs"><RotateCcwClock :size="18"/></span> History
          </NuxtLink>
          <NuxtLink class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs"><Scale :size="18"/></span> Compare
          </NuxtLink> 
          <p @click="logoutUser" class="flex items-center gap-1 hover:text-gray-200 cursor-pointer">
            <span class="text-xs"><LogOut :size="18"/></span> Logout
          </p>
        </nav>
      </div>
    </header>

    <!-- Page Content -->
    <main class="max-w-7xl mx-auto py-6">
      <slot />
    </main>
  </div>
</template>
