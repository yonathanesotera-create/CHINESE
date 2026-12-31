import { useEffect,useState } from "react";
import { readCookiePreferences,saveCookiePreferences } from "./cookieStore";
export function CookieManager({open,onClose}:{open:boolean;onClose:()=>void}) {
 const [analytics,setAnalytics]=useState(false);
 useEffect(()=>{if(open)setAnalytics(readCookiePreferences()?.analytics??false);},[open]);
 useEffect(()=>{if(!open)return;const fn=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose();};window.addEventListener("keydown",fn);return()=>window.removeEventListener("keydown",fn);},[open,onClose]);
 if(!open)return null;
 return <div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
  <section className="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
   <h2 id="cookie-title">ניהול העדפות עוגיות</h2><p>עוגיות ואחסון חיוניים נדרשים להפעלת האתר. אנליטיקה תופעל רק אם תבחר/י לאשר אותה.</p>
   <div className="preference-row"><div><strong>חיוניות</strong><small>נדרשות להפעלת האתר ולשמירת בחירת הפרטיות.</small></div><input type="checkbox" checked disabled aria-label="עוגיות חיוניות תמיד פעילות"/></div>
   <div className="preference-row"><div><strong>אנליטיקה</strong><small>מדידת שימוש ושיפור האתר. כרגע לא מוגדר ספק אנליטיקה כברירת מחדל.</small></div><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)} aria-label="הפעלת עוגיות אנליטיקה"/></div>
   <div className="modal-actions"><button className="button button-primary" onClick={()=>{saveCookiePreferences(analytics);onClose();}}>שמירת העדפות</button><button className="button button-outline" onClick={onClose}>סגירה</button></div>
  </section>
 </div>;
}
