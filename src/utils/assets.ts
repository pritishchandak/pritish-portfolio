/** Resolves a path inside public/ against the Vite base URL (works for /, /repo-name/ and custom domains). */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const resumeUrl = (file: string): string => asset(`resumes/${file}`);

/** True only when the PDF exists in public/resumes (detected at build / dev-server start). */
export const isResumeAvailable = (file: string): boolean => __RESUME_FILES__.includes(file);
