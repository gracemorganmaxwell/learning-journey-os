/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_IS_DEV_SERVER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
