<script setup>
// No explicit imports needed in Nuxt 3 for FeatureCard!
</script>

<template>
  <section class="bg-[#0a0516] py-20 px-6 border-t border-gray-900">
    <div class="max-w-6xl mx-auto">
      
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-16">
        <h2 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
          Everything you need to ship better code
        </h2>
        <p class="text-gray-400 text-base md:text-lg">
          Comprehensive analysis across multiple dimensions with actionable insights.
        </p>
      </div>

      <!-- Grid Wrapper (2 columns layout matching your screenshots) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <!-- Card 1: Security Analysis -->
        <featureCard 
          title="Security Analysis" 
          description="Detect injection vulnerabilities, hardcoded secrets, unsafe patterns, and authentication issues."
          iconColor="text-red-500"
          iconBg="bg-red-500/10"
        >
          <template #icon>
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </template>
        </featureCard>

        <!-- Card 2: Performance Review -->
        <featureCard 
          title="Performance Review" 
          description="Identify expensive operations, unnecessary loops, memory leaks, and optimization opportunities."
          iconColor="text-amber-500"
          iconBg="bg-amber-500/10"
        >
          <template #icon>
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </template>
        </featureCard>

        <!-- Card 3: Bug Detection -->
        <featureCard 
          title="Bug Detection" 
          description="Catch logic errors, null/undefined problems, async issues, and error handling gaps."
          iconColor="text-emerald-500"
          iconBg="bg-emerald-500/10"
        >
          <template #icon>
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </template>
        </featureCard>

        <!-- Card 4: Code Quality -->
        <featureCard 
          title="Code Quality" 
          description="Evaluate readability, naming conventions, code organization, and maintainability."
          iconColor="text-indigo-400"
          iconBg="bg-indigo-500/10"
        >
          <template #icon>
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </template>
        </featureCard>

        <!-- Card 5: Review History -->
        <featureCard 
          title="Review History" 
          description="Track your progress over time. Search, filter, and compare past reviews."
          iconColor="text-blue-500"
          iconBg="bg-blue-500/10"
        >
          <template #icon>
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </template>
        </featureCard>

        <!-- Card 6: Compare Reviews -->
        <featureCard 
          title="Compare Reviews" 
          description="Compare before and after to see how your improvements impacted your scores."
          iconColor="text-violet-500"
          iconBg="bg-violet-500/10"
        >
          <template #icon>
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </template>
        </featureCard>

      </div>
    </div>
  </section>
</template>
