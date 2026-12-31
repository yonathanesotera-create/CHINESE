import { useEffect,useState } from "react";
import { readCookiePreferences,saveCookiePreferences } from "./cookieStore";
export function CookieBanner({onManage}:{onManage:()=>void}) {
 const [visible,setVisible]=useState(false);
 useEffect(()=>{setVisible(!readCookiePreferences());},[]);
 if(!visible) return null;
 return <section className="cookie-banner" aria-label="הודעת עוגיות" aria-live="polite">
  <div><strong>העדפות פרטיות</strong><p>האתר משתמש באחסון חיוני להפעלתו. ניתן לאשר או לדחות מדידה אנליטית שאינה חיונית.</p></div>
  <div className="cookie-actions"><button className="button button-primary" onClick={()=>{saveCookiePreferences(true);setVisible(false);}}>אישור הכול</button><button className="button button-outline" onClick={()=>{saveCookiePreferences(false);setVisible(false);}}>דחיית אנליטיקה</button><button className="text-button" onClick={onManage}>הגדרות</button></div>
 </section>;
}
