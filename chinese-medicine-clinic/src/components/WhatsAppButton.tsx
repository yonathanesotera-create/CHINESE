import { WHATSAPP_URL } from "../lib/constants";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
export function WhatsAppButton() {
  return <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
    aria-label="שלח הודעת ווטסאפ מהירה לאלירן כהן" title="שליחת הודעת WhatsApp">
    <WhatsAppIcon/><span>WhatsApp</span>
  </a>;
}
