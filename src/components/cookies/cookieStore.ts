export type CookiePreferences = { essential: true; analytics: boolean; updatedAt: string };
const KEY = "clinic-cookie-preferences-v1";
export function readCookiePreferences(): CookiePreferences | null {
  try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) as CookiePreferences : null; } catch { return null; }
}
export function saveCookiePreferences(analytics:boolean): CookiePreferences {
  const value:CookiePreferences = {essential:true,analytics,updatedAt:new Date().toISOString()};
  localStorage.setItem(KEY,JSON.stringify(value)); return value;
}
