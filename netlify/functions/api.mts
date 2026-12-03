import type { Config, Context } from "@netlify/functions";
import { createExpressHandler } from "../../server/express-adapter";
import { createNetlifyApp } from "../../server/netlify-app";

const handleRequest = createExpressHandler(createNetlifyApp());

export default async function handler(req: Request, _context: Context) {
  return handleRequest(req);
}

// Path values must be string literals in this file. Netlify reads `config`
// from the AST and does not evaluate imports or spreads. A spread here
// bundles as `[undefined]` and fails with:
// Function api has a configuration error on 'path': Must be a string or array of strings
export const config: Config = {
  path: [
    "/api/books",
    "/api/books/:id",
    "/api/books/:id/generate",
    "/api/books/:id/ideas",
    "/api/ideas/:ideaId",
    "/api/kids/generate",
    "/api/kids/tts",
  ],
};
