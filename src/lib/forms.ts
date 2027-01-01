export interface ContactFormValues {
  fullName: string;
  phone: string;
  inquiryType: string;
  message: string;
  consent: boolean;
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
  });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload,
    });

    if (!response.ok) {
      throw new Error("bad status");
    }
  } catch {
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload,
    });
  }
}
