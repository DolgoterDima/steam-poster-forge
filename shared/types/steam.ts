/**
 * Raw game data from Steam API
 */
export interface SteamGame {
    appid: number;
    name: string;
    playtime_forever: number;
    playtime_2weeks?: number;
    img_icon_url: string;
    rtime_last_played?: number;
    has_community_visible_stats?: boolean;
}

/**
 * Enhanced game object for the library and UI
 */
export interface MappedGame {
    appid: number;
    name: string;
    slug: string;
    coverUrl: string;
    iconUrl: string | null;

    // Technical fields
    playtime_forever_minutes: number;
    playtime_recent_minutes: number;
    last_played_at: number;

    // State flags
    is_epic: boolean;
    is_recent_activity: boolean;
    is_forgotten_classic: boolean;
    is_stats_available: boolean;

    // Display fields
    playtime_hours: number;
}