<template>
  <div min-h-screen bg-black text-slate-200 font-mono>
    
    <header pt-10 pb-6 text-center border-b border-white  px-6>
       <NuxtLink to="/">
          <h1 text-5xl font-black italic uppercase tracking-tighter>
            <span neon-text>Steam</span> 
            <span text-rose-500 ml-2>Poster Forge</span>
          </h1>
       </NuxtLink>
       <p text-8px mt-2 text-slate-500 uppercase tracking-widest>
         System Status: Online // Port: 3000
       </p>
    </header>

<main class="max-w-1920px mx-auto px-6 py-6 md:px-12 lg:px-20">
      <NuxtPage />
    </main>

  </div>
</template>
 