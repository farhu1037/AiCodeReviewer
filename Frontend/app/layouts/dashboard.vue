<script setup lang="ts">
import {
  RotateCcwClock,
  LayoutDashboard,
  LogOut,
  SquareCode,
  Menu,
  X,
  Code,
} from "@lucide/vue";

import { useAuthStore } from "~/stores/auth.store.ts";

const { handleLogout } = useAuth();

const authStore = useAuthStore();
const { getAllReviews } = useReview();

const isMenuOpen = ref(false);
const isLogout = ref(false)

const logoutUser = async () => {
  await handleLogout();
  navigateTo("/login");
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const toggleIsLogout = () => {
  isLogout.value = !isLogout.value;
  isMenuOpen.value = false;
}

onMounted(async () => {
  if (!authStore.user) {
    await authStore.initialize();
  }

  await getAllReviews();
});
</script>

<template>
  <div class="min-h-screen bg-[#0B0A11] text-gray-100 relative">
    <!-- Logout Confirmation Modal -->
    <div v-if="isLogout" @click.self="isLogout = false" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 rounded-lg">
      <div class="bg-[#12121D] p-6 rounded-lg border border-gray-800/60 transition-all">
        <p class="text-white">Are you sure to log out?</p>
        <div class="text-white flex justify-between items-center mt-2">
          <button @click="toggleIsLogout">Cancel</button>
          <button @click="logoutUser">Logout</button>
        </div>
      </div>
    </div>
    <!-- Navbar -->
    <header
      class="sticky top-0 z-50 bg-[#0B0A11]/80 backdrop-blur-md border-b border-gray-800/60 py-4"
    >
      <div
        class="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6"
      >
        <!-- Logo -->
        <div class="flex items-center gap-2 text-violet-400 font-semibold text-lg">
          <SquareCode :size="24" />
          <span>CodeLens</span>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-6 text-sm text-gray-400">
          <NuxtLink
            to="/dashboard"
             exact-active-class="text-violet-400 bg-violet-500/10"
            class="flex items-center gap-1  px-3 py-1.5 rounded-lg"
          >
            <LayoutDashboard :size="18" />
            Dashboard
          </NuxtLink>

          <NuxtLink
            to="/new-review"
            exact-active-class="text-violet-400 bg-violet-500/10"
            class="flex items-center gap-1  px-3 py-1.5 rounded-lg"
          >
            <Code :size="18" />
            New Review
          </NuxtLink>

          <NuxtLink
            to="/history"
            exact-active-class="text-violet-400 bg-violet-500/10"
            class="flex items-center gap-1  px-3 py-1.5 rounded-lg"
          >
            <RotateCcwClock :size="18" />
            History
          </NuxtLink>

          <button
            @click="toggleIsLogout" 
            class="flex items-center gap-1 cursor-pointer"
          >
            <LogOut :size="18" />
            Logout
          </button>
        </nav>

        <!-- Mobile Menu Button -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden text-gray-300 hover:text-white"
          aria-label="Toggle menu"
        >
          <X v-if="isMenuOpen" :size="24" />
          <Menu v-else :size="24" />
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div
        v-if="isMenuOpen"
        class="md:hidden border-t border-gray-800/60 mt-4 px-4 sm:px-6 pt-4 pb-2"
      >
        <nav class="flex flex-col gap-2 text-sm">
          <NuxtLink
            to="/dashboard"
            @click="closeMenu"
            class="flex items-center gap-2 px-3 py-2.5 rounded-lg text-violet-400 bg-violet-500/10"
          >
            <LayoutDashboard :size="18" />
            Dashboard
          </NuxtLink>

          <NuxtLink
            to="/new-review"
            @click="closeMenu"
            class="flex items-center gap-2 px-3 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/40"
          >
            <Code :size="18" />
            New Review
          </NuxtLink>

          <NuxtLink
            to="/history"
            @click="closeMenu"
            class="flex items-center gap-2 px-3 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/40"
          >
            <RotateCcwClock :size="18" />
            History
          </NuxtLink>

          <button
            @click="toggleIsLogout"
            class="flex items-center gap-2 px-3 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/40 text-left"
          >
            <LogOut :size="18" />
            Logout
          </button>
        </nav>
      </div>
    </header>

    <!-- Page Content -->
    <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6">
      <slot />
    </main>
  </div>
</template>