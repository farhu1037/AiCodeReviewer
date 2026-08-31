<script setup>
const {handleRegister, isLoading} = useAuth();

const username = ref('')
const email = ref('')
const password = ref('')
const errorMsg = ref('')

const handleSubmit = async () => {
  errorMsg.value = ''
  const res = await handleRegister({username: username.value, email: email.value, password: password.value})
  if (res?.success) {
    username.value = ""
    password.value = ""
    email.value = ""
    navigateTo("/dashboard")
  } else {
    errorMsg.value = res?.message || "Registration failed"
  }
}

const handleOAuth = (provider) => {
  console.log(`OAuth trigger initiated for: ${provider}`)
}
</script>

<template>
  <div>
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-100 h-100 bg-purple-900/10 blur-[100px] rounded-full pointer-events-none"></div>

    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
      <h2 class="text-3xl font-extrabold text-white tracking-tight">Create your account</h2>
      <p class="mt-2 text-sm text-gray-400">
        Already have an account?
        <NuxtLink to="/login" class="font-medium text-[#5350f6] hover:text-[#7c75ff] transition-colors ml-1">
          Sign in here
        </NuxtLink>
      </p>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
      <div class="bg-[#12111a] border border-gray-900 rounded-2xl p-6 sm:p-10 shadow-2xl relative shadow-purple-950/10">
        
        <div v-if="errorMsg" class="mb-4 p-3 bg-red-900/40 border border-red-700 text-red-200 text-xs rounded-lg">
          {{ errorMsg }}
        </div>
        
        <!-- OAuth Social Buttons Wrapper -->
        <div class="grid grid-cols-2 gap-3 mb-6">
          <button 
            type="button"
            @click="handleOAuth('github')"
            class="w-full flex items-center justify-center gap-2 bg-[#0a0516] hover:bg-[#161424] border border-gray-800 hover:border-gray-700 text-gray-200 text-sm font-medium py-2.5 px-4 rounded-lg transition-all"
          >
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </button>
          
          <button 
            type="button"
            @click="handleOAuth('google')"
            class="w-full flex items-center justify-center gap-2 bg-[#0a0516] hover:bg-[#161424] border border-gray-800 hover:border-gray-700 text-gray-200 text-sm font-medium py-2.5 px-4 rounded-lg transition-all"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.256-3.133C18.317 1.834 15.518 1 12.24 1c-6.077 0-11 4.923-11 11s4.923 11 11 11c6.343 0 10.556-4.436 10.556-10.745 0-.724-.078-1.276-.173-1.685H12.24z"/>
            </svg>
            Google
          </button>
        </div>

        <div class="relative flex items-center justify-center mb-6">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-900"></div></div>
          <span class="relative bg-[#12111a] px-3 font-mono text-xs uppercase tracking-widest text-gray-600">or continue with</span>
        </div>

        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div>
            <label for="name" class="block text-sm font-semibold tracking-wide text-gray-300">Full name</label>
            <div class="mt-1.5">
              <input id="name" v-model="username" type="text" autocomplete="name" required class="block w-full bg-[#0a0516] border border-gray-800 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#5350f6] focus:ring-1 focus:ring-[#5350f6] text-sm transition-all" placeholder="John Doe" />
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm font-semibold tracking-wide text-gray-300">Email address</label>
            <div class="mt-1.5">
              <input id="email" v-model="email" type="email" autocomplete="email" required class="block w-full bg-[#0a0516] border border-gray-800 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#5350f6] focus:ring-1 focus:ring-[#5350f6] text-sm transition-all" placeholder="you@example.com" />
            </div>
          </div>

          <div>
            <label for="password" class="block text-sm font-semibold tracking-wide text-gray-300">Password</label>
            <div class="mt-1.5">
              <input id="password" v-model="password" type="password" autocomplete="new-password" required class="block w-full bg-[#0a0516] border border-gray-800 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-[#5350f6] focus:ring-1 focus:ring-[#5350f6] text-sm transition-all" placeholder="At least 8 characters" />
            </div>
          </div>

          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input id="terms"  type="checkbox" required class="h-4 w-4 rounded bg-[#0a0516] border-gray-800 text-[#5350f6] focus:ring-[#5350f6] accent-[#5350f6]" />
            </div>
            <div class="ml-2 text-xs">
              <label for="terms" class="text-gray-400 select-none">
                I agree to the <a href="#" class="font-medium text-[#5350f6] hover:text-[#7c75ff] transition-colors">Terms of Service</a> and <a href="#" class="font-medium text-[#5350f6] hover:text-[#7c75ff] transition-colors">Privacy Policy</a>.
              </label>
            </div>
          </div>

          <div>
            <button type="submit" class="w-full bg-[#5350f6] hover:bg-[#423ed8] text-white px-5 py-3 rounded-lg font-medium text-sm transition-all shadow-md shadow-[#5350f6]/20 flex items-center justify-center gap-2">
              Get Started Free &rarr;
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>
</template>
