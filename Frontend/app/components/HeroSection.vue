<script setup>
// Nuxt 3 auto-imports HeroContent and CodePreviewCard automatically!
</script>

<template>
  <section class="relative bg-[#0a0516] pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden">
    <!-- Optional: Subtle background ambient glow to unify the section -->
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-125 h-125 bg-purple-900/10 blur-[120px] rounded-full pointer-events-none"></div>

    <div class="max-w-7xl mx-auto relative z-10"> 
      <!-- 
        Responsive Layout Grid:
        - Stacks vertically on mobile/tablet (1 column)
        - Switches side-by-side on large desktop screens (2 columns)
        - Centers items vertically along the axis
      -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center ">
    
        <!-- Left Side: Hero Headings, Badge, & CTAs -->
        <div class="w-full">
          <HeroContent />
        </div>

        <!-- Right Side: Terminal Metrics Box -->
        <div class="w-full">
          <CodePreviewCard />
        </div>

      </div>
    </div>
  </section>
</template>
