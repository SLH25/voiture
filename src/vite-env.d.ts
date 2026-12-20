/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** WhatsApp number, digits only (local e.g. 657066834, or international e.g. 971552616213). */
  readonly VITE_WHATSAPP_NUMBER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
