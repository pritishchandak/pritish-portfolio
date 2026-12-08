/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
}

/** PDF file names found in public/resumes at build/dev-server start. */
declare const __RESUME_FILES__: string[];
