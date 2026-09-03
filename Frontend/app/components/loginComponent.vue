<script setup>
const { handleLogin } = useAuth();
import { loginSchema } from "~/validations/schema.validations";

const email = ref("");
const password = ref("");
const errors = ref({});
const errorMsg = ref(null);

const handleSubmit = async () => {
  errors.value = {};

  const validated = loginSchema.safeParse({
    email: email.value,
    password: password.value,
  });
  if (!validated.success) {
    for (const issue of validated.error.issues) {
      errors.value[issue.path[0]] = issue.message;
    }
    return;
  }

  const res = await handleLogin({
    email: email.value,
    password: password.value,
  });
  console.log(res);
  if (res?.success) {
    email.value = "";
    password.value = "";
    navigateTo("/dashboard");
  } else {
    errorMsg.value = res?.message || "Invalid credentials";
  }
};

const handleOAuth = (provider) => {
  // Hook up your authentication provider logic here later (e.g., Supabase, NextAuth/NuxtAuth)
  console.log(`OAuth trigger initiated for: ${provider}`);
};
</script>

<template>
  <div class="relative">
    <div
      v-if="errorMsg"
      role="alert"
      :class="{ 'opacity-100 left-0': errorMsg }"
      class="text-red-400 text-center font-medium absolute -top-16 left-0 right-0 z-50 bg-[#1e102a] border border-red-800/60 rounded-md p-3 transition-opacity duration-300 shadow-lg"
    >
      {{ errorMsg }}
    </div>
    <div
      class="absolute top-1/4 left-1/2 -translate-x-1/2 w-100 h-100 bg-purple-900/10 blur-[100px] rounded-full pointer-events-none"
    ></div>

    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
      <h2 class="text-3xl font-extrabold text-white tracking-tight">
        Welcome back
      </h2>
      <p class="mt-2 text-sm text-gray-400">
        Or
        <NuxtLink
          to="/register"
          class="font-medium text-[#5350f6] hover:text-[#7c75ff] transition-colors ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5350f6] rounded"
        >
          create a free developer account
        </NuxtLink>
      </p>
    </div>

    <div
      class="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0"
    >
      <div
        class="bg-[#12111a] border border-gray-900 rounded-2xl p-6 sm:p-10 shadow-2xl relative shadow-purple-950/10"
      >
        <!-- OAuth Social Buttons Wrapper -->
        <div class="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            @click="handleOAuth('github')"
            aria-label="Sign in with GitHub"
            class="w-full flex items-center justify-center gap-2 bg-[#0a0516] hover:bg-[#161424] border border-gray-800 hover:border-gray-700 text-gray-200 text-sm font-medium py-2.5 px-4 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-[#5350f6]"
          >
            GitHub
          </button>

          <button
            type="button"
            @click="handleOAuth('google')"
            aria-label="Sign in with Google"
            class="w-full flex items-center justify-center gap-2 bg-[#0a0516] hover:bg-[#161424] border border-gray-800 hover:border-gray-700 text-gray-200 text-sm font-medium py-2.5 px-4 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-[#5350f6]"
          >
            Google
          </button>
        </div>

        <!-- Custom Brand Divider -->
        <div class="relative flex items-center justify-center mb-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-900"></div>
          </div>
          <span
            class="relative bg-[#12111a] px-3 font-mono text-xs uppercase tracking-widest text-gray-400"
            >or continue with</span
          >
        </div>

        <form class="space-y-6" @submit.prevent="handleSubmit" novalidate>
          <div>
            <label
              for="email"
              class="block text-sm font-semibold tracking-wide text-gray-300"
              >Email address</label
            >
            <div class="mt-1.5">
              <input
                id="email"
                v-model="email"
                type="email"
                autocomplete="email"
                :aria-invalid="!!errors.email"
                required
                class="block w-full bg-[#0a0516] border border-gray-800 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#5350f6] focus:ring-1 focus:ring-[#5350f6] text-sm transition-all"
                placeholder="you@example.com"
              />
              <span
                v-if="errors.email"
                role="alert"
                class="text-red-400 text-xs mt-1 block font-normal"
                >{{ errors.email }}</span
              >
            </div>
          </div>

          <div>
            <label
              for="password"
              class="block text-sm font-semibold tracking-wide text-gray-300"
              >Password</label
            >
            <div class="mt-1.5">
              <input
                id="password"
                v-model="password"
                type="password"
                autocomplete="current-password"
                :aria-invalid="!!errors.password"
                required
                class="block w-full bg-[#0a0516] border border-gray-800 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#5350f6] focus:ring-1 focus:ring-[#5350f6] text-sm transition-all"
                placeholder="••••••••"
              />
              <span
                v-if="errors.password"
                role="alert"
                class="text-red-400 text-xs mt-1 block font-normal"
                >{{ errors.password }}</span
              >
            </div>
          </div>

          <div>
            <button
              type="submit"
              class="w-full bg-[#5350f6] hover:bg-[#423ed8] text-white px-5 py-3 rounded-lg font-medium text-sm transition-all shadow-md shadow-[#5350f6]/20 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5350f6]"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
