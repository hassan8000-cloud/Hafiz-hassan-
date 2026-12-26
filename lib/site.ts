export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923327264418';
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'bin.tahir800@gmail.com';
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;
export const DEFAULT_MESSAGE =
  'Hello Naqsha Studio, I am interested in your AutoCAD 2D drawing services.';
export const whatsappUrl = (message = DEFAULT_MESSAGE) =>
  `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
export const whatsappReady = /^\d{10,15}$/.test(WHATSAPP_NUMBER);
