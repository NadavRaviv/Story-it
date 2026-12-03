/**
 * Read one environment variable.
 * Netlify Functions expose Netlify.env.get; the Express server on Replit only
 * has process.env. Prefer the Netlify API when it exists, then process.env.
 */
export function readEnv(name: string): string | undefined {
  try {
    const netlifyEnv = (
      globalThis as {
        Netlify?: { env?: { get?: (key: string) => string | undefined } };
      }
    ).Netlify?.env;
    if (typeof netlifyEnv?.get === "function") {
      const value = netlifyEnv.get(name);
      if (value) return value;
    }
  } catch {
    // Netlify.env is absent when this module runs inside the Express server.
  }

  const value = process.env[name];
  return value ? value : undefined;
}
