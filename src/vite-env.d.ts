/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_ROUTER?: 'hash' | 'browser'
  readonly VITE_ENQUIRY_ENDPOINT?: string
  readonly VITE_PLAUSIBLE_DOMAIN?: string
  readonly VITE_BOOKING_URL?: string
}
interface ImportMeta { readonly env: ImportMetaEnv }
