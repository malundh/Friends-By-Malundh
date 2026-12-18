
export const SUPABASE_URL = 'https://wfssvvoiyytiyygbmbzr.supabase.co';

export const SUPABASE_ANON_KEY = 'sb_publishable_Y_NkQJjZaN0kDXBuH0y63g_4o10U_V7';

export const configured =
  !SUPABASE_URL.startsWith('DIN_') &&
  !SUPABASE_ANON_KEY.startsWith('DIN_');

export const MAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';

export const DEFAULT_CENTER = [18.0686, 59.3293];
