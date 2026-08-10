<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  iconColor: {
    type: String,
    default: 'text-blue-500'
  },
  iconBg: {
    type: String,
    default: 'bg-blue-500/10'
  }
})
</script>

<template>
  <div class="bg-[#12111a] border border-gray-900 hover:border-gray-800 rounded-xl p-6 transition-all duration-300 flex flex-col items-start text-left group">
    <!-- Icon Container Wrapper -->
    <div :class="['p-3 rounded-lg mb-5 flex items-center justify-center', iconBg]">
      <div :class="['w-5 h-5 flex items-center justify-center', iconColor]">
        <slot name="icon" />
      </div>
    </div>

    <!-- Content -->
    <h3 class="text-white text-lg font-semibold tracking-wide mb-2 group-hover:text-[#5350f6] transition-colors">
      {{ title }}
    </h3>
    <p class="text-gray-400 text-sm leading-relaxed font-normal">
      {{ description }}
    </p>
  </div>
</template>
