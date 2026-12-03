/**
 * Public API paths the browser calls. The Netlify function config and the
 * Express router both use this list so the URLs stay identical.
 */
export const netlifyApiPaths = [
  "/api/books",
  "/api/books/:id",
  "/api/books/:id/generate",
  "/api/books/:id/ideas",
  "/api/ideas/:ideaId",
  "/api/kids/generate",
  "/api/kids/tts",
] as const;
