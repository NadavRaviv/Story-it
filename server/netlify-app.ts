import express, { type Express, type NextFunction, type Request, type Response } from "express";
import { registerApiRoutes } from "./api-routes";

/**
 * Express app for Netlify Functions. It does not listen, serve the SPA, or
 * register Replit chat routes. Static files and the SPA fallback are the CDN.
 */
export function createNetlifyApp(): Express {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  registerApiRoutes(app);

  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    console.error("Internal Server Error:", err);

    if (res.headersSent) {
      return next(err);
    }

    return res.status(status).json({ message });
  });

  return app;
}
