/// <reference types="vite/client" />

declare const __PUBLIC_ASSETS__: string[];

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
