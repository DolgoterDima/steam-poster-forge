<template>
  <div class="py-10">
    <NuxtLink 
      to="/" 
      class="inline-flex items-center text-cyan-500 hover:text-cyan-400 mb-8 no-underline group"
    >
      <span class="i-carbon-arrow-left mr-2 transition-transform group-hover:-translate-x-1"></span>
      <span class="font-mono uppercase text-xs tracking-widest">Back to Library</span>
    </NuxtLink>

    <div cyber-card class="p-8 border-l-4 border-cyan-500 bg-gray-900/50">
      <h1 class="text-4xl font-black uppercase tracking-tighter neon-text mb-2">
        {{ route.params.slug.toString().replace(/-/g, ' ') }}
      </h1>
      <p class="font-mono text-xs text-slate-500 uppercase tracking-widest">
        System Protocol: Overview_Mode // ID: {{ route.params.slug }}
      </p>
    </div>
    
    <div mt-10 p-10   border-dashed border-white text-center>
      <p font-mono text-slate-500 animate-pulse>
        > WAITING FOR DATA MODULES... LOADING TOMORROW
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
// Ми використовуємо назву зі slug, поки не підключили отримання повних даних від BFF
</script>