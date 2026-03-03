<template>
     <div v-if="pending">
      <p neon-text animate-pulse>Loading system data...</p>
    </div>

    <div v-else-if="error">
      <p text-rose-500>Error: {{ error }}</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
      <NuxtLink 
        v-for="game in games" 
        :key="game.appid"
        :to="`/game/${game.slug}`"
        class="flex flex-col no-underline text-inherit group"
      >
        <article 
          cyber-card 
          class="relative h-full flex flex-col transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_20px_50px_rgba(0,255,255,0.2)]"
        >
          <div class="relative aspect-[2/3] overflow-hidden bg-gray-900 mb-4">
            <NuxtImg
              v-if="game.coverUrl"
              :src="game.coverUrl"
              :alt="game.name"
              class="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
              format="webp"
              quality="80"
              sizes="sm:100vw md:50vw lg:25vw"
              :placeholder="[50, 75, 75, 5]" 
            />
            
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

            <div v-if="game.isEpic" epic-badge absolute top-3 right-3 z-10>Epic</div>
          </div>
          
          <div class="px-5 pb-5 flex flex-col grow">
            <div flex justify-between items-start mb-2 font-mono>
              <span text-8px text-cyan-500 opacity-50 uppercase>#ID_{{ game.appid }}</span>
            </div>

            <h3 
              text-xl font-bold uppercase mb-4 leading-tight 
              transition-all duration-300
              class="tracking-tighter group-hover:tracking-normal group-hover:text-cyan-400 line-clamp-2"
            >
              {{ game.name }}
            </h3>

            <div mt-auto flex justify-between items-end border-t border-white  pt-4>
              <div text-left font-mono>
                <p text-8px uppercase opacity-40 leading-none>Status: Logged</p>
                <p text-lg font-black text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]>
                  {{ game.playtime }}H
                </p>
              </div>
              
              <div class="relative flex items-center justify-center w-8 h-8 self-end">
                 <div class="absolute inset-0 bg-cyan-500/20 rounded-full animate-ping group-hover:bg-cyan-500/40"></div>
                 <div class="i-carbon-view text-xl text-cyan-500"></div>
              </div>
            </div>
          </div>
        </article>
      </NuxtLink>
    </div> 
     </template>

<script setup lang="ts">
const steamId = ref('76561198074482277')

const { data: games, pending, error } = await useFetch('/api/games', {
  query: { steamId },
  watch: [steamId] 
})
</script>

 