/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** WhatsApp number in international format, digits only (e.g. 971552616213). */
  readonly VITE_WHATSAPP_NUMBER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
