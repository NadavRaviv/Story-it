import type { Express } from "express";
import type { Server } from "http";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerApiRoutes } from "./api-routes";
import { getOpenAI } from "./openai";

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  // Same as the previous module-scope client: the Express process fails
  // to start when neither OpenAI env var is set.
  getOpenAI();
  // Chat routes stay on the long-running Express server. The client never
  // calls them; the Netlify function does not register them.
  registerChatRoutes(app);
  registerApiRoutes(app);

  return httpServer;
}
