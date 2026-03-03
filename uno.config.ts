import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
    presets: [
        presetUno(),
        presetAttributify(),
        presetIcons()
    ],
    shortcuts: {
        'cyber-card': 'border-l-4 border-cyan-400 bg-gray-900/50 p-4 transition-all hover:bg-black hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]',
        'neon-text': 'text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]',
        'epic-badge': 'bg-rose-600 text-[10px] px-2 py-0.5 animate-pulse uppercase font-bold'
    }
})