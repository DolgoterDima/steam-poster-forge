const STEAM_ICON_API_PREFIX = 'http://media.steampowered.com/steamcommunity/public/images/apps';
const STEAM_COVER_API_PREFIX = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps';

/**
 * Generates a URL for the game icon using the official Steam CDN.
 * @param appid - Steam Application ID
 * @param hash - Icon hash from Steam API
 */
export const getSteamIconUrl = (appid: number | string, hash: string): string => {
    if (!hash) return '';
    // 2. Using the constant makes the logic cleaner and easier to update
    return `${STEAM_ICON_API_PREFIX}/${appid}/${hash}.jpg`;
};

/**
 * Generates a URL for the 600x900 library cover.
 */
export const getSteamCoverUrl = (appid: number | string): string => {
    return `${STEAM_COVER_API_PREFIX}/${appid}/library_600x900.jpg`;
};