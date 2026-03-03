import { SteamGame } from "@/shared/types/steam"


export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig(event)
    const query = getQuery(event)
    const EPIC_PLAYTIME_HOURS = 20

    const apiKey = config.steamApiKey?.trim()
    const steamId = (query.steamId || config.steamUserId)?.toString().trim()
    if (!config.steamApiKey) {
        console.error('КРИТИЧНО: Ключ API не знайдено в runtimeConfig!');
    }

    console.log('--- API REQUEST CHECK ---')
    console.log('Key length:', apiKey?.length) // Має бути 32 символи
    console.log('Target SteamID:', steamId)

    const response: any = await $fetch('https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/', {
        query: {
            key: config.steamApiKey,
            steamid: steamId,
            include_appinfo: true
        }
    })

    return (response.response?.games || []).map((game: SteamGame) => {
        // Technical calculations
        const playtimeForeverMinutes = game.playtime_forever;
        const playtimeRecentMinutes = game.playtime_2weeks || 0;
        const playtimeForeverHours = Math.round(playtimeForeverMinutes / 60);
        const lastPlayedTimestamp = game.rtime_last_played || 0;

        // Threshold for "Forgotten Classic" (half a year in seconds)
        const HALF_YEAR_IN_SECONDS = 180 * 24 * 60 * 60;
        const isForgottenClassic = playtimeForeverHours > 50 &&
            lastPlayedTimestamp < (Math.floor(Date.now() / 1000) - HALF_YEAR_IN_SECONDS);

        return {
            // Basic Identity
            appid: game.appid,
            name: game.name,
            slug: getFullSlug(game.name, game.appid),

            // Media Assets
            coverUrl: getSteamCoverUrl(game.appid),
            iconUrl: game.img_icon_url ? getSteamIconUrl(game.appid, game.img_icon_url) : null,

            // Technical Data (for sorting and filtering)
            playtime_forever_minutes: playtimeForeverMinutes,
            playtime_recent_minutes: playtimeRecentMinutes,
            last_played_at: lastPlayedTimestamp,

            // Boolean Flags (States)
            is_epic: playtimeForeverHours > EPIC_PLAYTIME_HOURS,
            is_recent_activity: playtimeRecentMinutes > 0,
            is_forgotten_classic: isForgottenClassic,
            is_stats_available: !!game.has_community_visible_stats,

            // Template Data (UI display)
            playtime_hours: playtimeForeverHours,
        }
    })
})