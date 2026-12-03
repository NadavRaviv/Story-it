import type { Config, Context } from "@netlify/functions";
import { netlifyApiPaths } from "../../server/api-paths";
import { createExpressHandler } from "../../server/express-adapter";
import { createNetlifyApp } from "../../server/netlify-app";

const handleRequest = createExpressHandler(createNetlifyApp());

export default async function handler(req: Request, _context: Context) {
  return handleRequest(req);
}

export const config: Config = {
  path: [...netlifyApiPaths],
};
