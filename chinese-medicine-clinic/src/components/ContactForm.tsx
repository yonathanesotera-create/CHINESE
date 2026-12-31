import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { validateContactForm, submitContactForm } from "../lib/forms";
import type { ContactFormValues } from "../lib/forms";
const initial: ContactFormValues = {fullName:"",phone:"",inquiryType:"",message:"",consent:false};
export function ContactForm() {
  const [values,setValues] = useState(initial);
  const [errors,setErrors] = useState<Record<string,string>>({});
  const [status,setStatus] = useState("");
  const [busy,setBusy] = useState(false);
  const update = (key:keyof ContactFormValues,value:string|boolean) => setValues(v=>({...v,[key]:value}));
  async function handleSubmit(e:FormEvent) {
    e.preventDefault(); setStatus("");
    const next = validateContactForm(values); setErrors(next);
    if(Object.keys(next).length) return;
    setBusy(true);
    try { await submitContactForm(values); setStatus("הפנייה נשלחה בהצלחה. תודה!"); setValues(initial); }
    catch(err) { setStatus(err instanceof Error ? err.message : "אירעה שגיאה בשליחה."); }
    finally { setBusy(false); }
  }
  return <form className="contact-form" onSubmit={handleSubmit} noValidate>
    <div className="form-grid">
      <label>שם מלא<input autoComplete="name" value={values.fullName} onChange={e=>update("fullName",e.target.value)} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName?"name-error":undefined}/>{errors.fullName&&<small id="name-error" className="error">{errors.fullName}</small>}</label>
      <label>מספר טלפון<input type="tel" autoComplete="tel" inputMode="tel" placeholder="05X-XXXXXXX" value={values.phone} onChange={e=>update("phone",e.target.value)} aria-invalid={!!errors.phone}/>{errors.phone&&<small className="error">{errors.phone}</small>}</label>
      <label className="full-span">נושא הפנייה<select value={values.inquiryType} onChange={e=>update("inquiryType",e.target.value)} aria-invalid={!!errors.inquiryType}><option value="">בחירת נושא</option><option>תיאום פגישה</option><option>בירור על שיטות טיפול</option><option>שאלה כללית</option><option>אחר</option></select>{errors.inquiryType&&<small className="error">{errors.inquiryType}</small>}</label>
      <label className="full-span">הודעה<textarea rows={5} value={values.message} onChange={e=>update("message",e.target.value)} aria-invalid={!!errors.message}/>{errors.message&&<small className="error">{errors.message}</small>}</label>
    </div>
    <p className="privacy-hint">לשמירה על פרטיותך, אין לכלול בטופס מידע רפואי, אבחנות, פרטי תרופות או מידע אישי רגיש. אפשר למסור פרטים רלוונטיים בשיחה ישירה.</p>
    <label className="check-label"><input type="checkbox" checked={values.consent} onChange={e=>update("consent",e.target.checked)}/> קראתי את <Link to="/privacy-policy">מדיניות הפרטיות</Link> ואני מסכים/ה לשימוש בפרטים לצורך מענה לפנייה.</label>
    {errors.consent&&<small className="error">{errors.consent}</small>}
    <button className="button button-primary" disabled={busy}>{busy?"שולח…":"שליחת פנייה"}</button>
    {status&&<p className="form-status" role="status" aria-live="polite">{status}</p>}
  </form>;
}
