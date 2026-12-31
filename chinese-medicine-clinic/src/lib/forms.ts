export type ContactFormValues = { fullName: string; phone: string; inquiryType: string; message: string; consent: boolean };
export type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 2) errors.fullName = "נא להזין שם מלא.";
  const phone = values.phone.replace(/[^\d+]/g, "");
  if (!/^(?:\+972|0)5\d{8}$/.test(phone)) errors.phone = "נא להזין מספר טלפון ישראלי תקין.";
  if (!values.inquiryType) errors.inquiryType = "נא לבחור נושא פנייה.";
  if (values.message.trim().length < 5) errors.message = "נא לכתוב הודעה קצרה.";
  if (!values.consent) errors.consent = "נדרש אישור לקריאת מדיניות הפרטיות.";
  return errors;
}

export async function submitContactForm(values: ContactFormValues): Promise<void> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (!endpoint) throw new Error("טופס הפנייה עדיין אינו מחובר. אפשר ליצור קשר בטלפון, בדוא״ל או בוואטסאפ.");
  const response = await fetch(endpoint, {
    method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ ...values, source: "website", submittedAt: new Date().toISOString() })
  });
  if (!response.ok) throw new Error("לא ניתן לשלוח כרגע את הטופס. אפשר לנסות שוב או ליצור קשר ישירות.");
}
