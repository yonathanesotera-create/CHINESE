export interface ContactFormValues {
  fullName: string;
  phone: string;
  inquiryType: string;
  message: string;
  consent: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "נא להזין שם מלא.";
  }

  const normalizedPhone = values.phone.replace(/[^\d+]/g, "");
  if (!/^(?:\+?972|0)5\d{8}$/.test(normalizedPhone)) {
    errors.phone = "נא להזין מספר טלפון ישראלי תקין.";
  }

  if (!values.inquiryType.trim()) {
    errors.inquiryType = "נא לבחור נושא פנייה.";
  }

  if (!values.message.trim()) {
    errors.message = "נא לכתוב הודעה קצרה.";
  }

  if (!values.consent) {
    errors.consent = "יש לאשר יצירת קשר בהתאם למדיניות הפרטיות.";
  }

  return errors;
}

function createSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function submitContactForm(values: ContactFormValues): Promise<void> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

  if (!endpoint) {
    throw new Error(
      "טופס הפנייה עדיין אינו מחובר. אפשר ליצור קשר בטלפון, בדוא״ל או בוואטסאפ."
    );
  }

  const payload = JSON.stringify({
    ...values,
    source: "website",
    submittedAt: new Date().toISOString(),
    submissionId: createSubmissionId(),
  });

  await fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: payload,
  });
}
