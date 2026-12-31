import { Link, NavLink, Outlet } from "react-router-dom";
import { CalendarDays, Menu, X, Settings2 } from "lucide-react";
import { useState } from "react";
import { BRAND_NAME } from "../lib/constants";
import { WhatsAppButton } from "./WhatsAppButton";
import { CookieBanner } from "./cookies/CookieBanner";
import { CookieManager } from "./cookies/CookieManager";

const links = [{to:"/",label:"ראשי"},{to:"/treatments",label:"שיטות טיפול"},{to:"/about",label:"אודות"},{to:"/contact",label:"יצירת קשר"}];
export function Layout() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [cookieOpen,setCookieOpen] = useState(false);
  return <>
    <a className="skip-link" href="#main-content">דלג לתוכן המרכזי</a>
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label={`${BRAND_NAME} – לדף הבית`}><img className="brand-logo" src="/media/logo.webp" alt=""/><span className="brand-copy">{BRAND_NAME}<small>באר שבע</small></span></Link>
        <button className="menu-toggle" aria-label={menuOpen ? "סגירת תפריט" : "פתיחת תפריט"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={()=>setMenuOpen(v=>!v)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
        <nav id="main-nav" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="ניווט ראשי">
          {links.map(l=><NavLink key={l.to} to={l.to} end={l.to==="/"} onClick={()=>setMenuOpen(false)}>{l.label}</NavLink>)}
          <Link className="button button-primary nav-cta" to="/contact" onClick={()=>setMenuOpen(false)}><CalendarDays size={17}/> קביעת תור</Link>
        </nav>
      </div>
    </header>
    <main id="main-content" tabIndex={-1}><Outlet/></main>
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><strong>{BRAND_NAME}</strong><p>דיקור סיני, צמחי מרפא, טווינא, כוסות רוח, מוקסה ותזונה סינית בבאר שבע.</p></div>
        <div><strong>ניווט ומידע</strong><Link to="/privacy-policy">מדיניות פרטיות</Link><Link to="/terms">תנאי שימוש והבהרה רפואית</Link><Link to="/accessibility">הצהרת נגישות</Link><Link to="/cookies">מדיניות עוגיות</Link>
          <button className="text-button" onClick={()=>setCookieOpen(true)}><Settings2 size={15}/> ניהול העדפות עוגיות</button></div>
        <div><strong>יצירת קשר</strong><a href="tel:+972545899953">054-5899953</a><a href="mailto:elirandikur@gmail.com">elirandikur@gmail.com</a><span>גבריהו חיים 5, באר שבע</span></div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} {BRAND_NAME}. כל הזכויות שמורות.</div>
    </footer>
    <WhatsAppButton/>
    <CookieBanner onManage={()=>setCookieOpen(true)}/>
    <CookieManager open={cookieOpen} onClose={()=>setCookieOpen(false)}/>
  </>;
}
