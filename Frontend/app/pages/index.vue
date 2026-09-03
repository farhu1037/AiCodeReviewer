<script setup>
useSeoMeta({
  title: 'AI Code Reviewer - Intelligent Automated Code Analysis',
  ogTitle: 'AI Code Reviewer - Instant AI Code Analysis',
  description: 'AI Code Reviewer uses advanced AI to analyze code quality, catch bugs, scan security vulnerabilities, and optimize performance in seconds.',
  ogDescription: 'Instant automated code reviews, security scans, and refactoring insights powered by AI.',
  ogType: 'website',
});

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': 'AI Code Reviewer',
        'applicationCategory': 'DeveloperApplication',
        'operatingSystem': 'Web',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'description': 'AI-powered code quality and security automated code review tool.'
      })
    }
  ]
});
</script>

<template>
  <div>
    <!-- <Navbar /> -->
    <HeroSection />
    <FeaturesGrid />
    <FocusSelection />
    <CallToAction />
    <Footer />
  </div>
</template>
