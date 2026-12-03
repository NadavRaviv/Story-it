import type { Express } from "express";
import serverless from "serverless-http";

type LambdaResult = {
  statusCode?: number;
  headers?: Record<string, string | number | boolean | undefined>;
  multiValueHeaders?: Record<string, Array<string | number | boolean> | undefined>;
  body?: string | null;
  isBase64Encoded?: boolean;
};

const BINARY_CONTENT_TYPES = [
  "audio/*",
  "image/*",
  "application/octet-stream",
  "application/pdf",
];

/**
 * Express path for a request that may have been rewritten to the function's
 * default URL. config.path serves the original /api URL; this also accepts
 * the rewritten form so a redirect-based deploy still hits the same routes.
 */
export function normalizeApiPath(pathname: string): string {
  const prefix = "/.netlify/functions/api";
  if (pathname === prefix) return "/api";
  if (pathname.startsWith(`${prefix}/`)) {
    return `/api${pathname.slice(prefix.length)}`;
  }
  return pathname;
}

function lambdaResultToResponse(result: LambdaResult): Response {
  const status = result.statusCode ?? 200;
  const headers = new Headers();

  for (const [key, value] of Object.entries(result.headers ?? {})) {
    if (value == null || value === "") continue;
    if (key.toLowerCase() === "transfer-encoding") continue;
    headers.set(key, String(value));
  }

  for (const [key, values] of Object.entries(result.multiValueHeaders ?? {})) {
    if (!values?.length) continue;
    if (key.toLowerCase() !== "set-cookie") continue;
    for (const value of values) headers.append(key, String(value));
  }

  const emptyStatus = status === 204 || status === 205 || status === 304;
  if (emptyStatus || result.body == null || result.body === "") {
    headers.delete("content-length");
    headers.delete("content-type");
    return new Response(null, { status, headers });
  }

  const body = result.isBase64Encoded
    ? Buffer.from(result.body, "base64")
    : result.body;

  return new Response(body, { status, headers });
}

/**
 * Mount an Express app on a modern Netlify Function (Request → Response).
 * One app and one pg Pool live in module scope; this does not listen on a port.
 */
export function createExpressHandler(app: Express) {
  const handler = serverless(app, {
    binary: BINARY_CONTENT_TYPES,
  });

  return async function handleRequest(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const pathname = normalizeApiPath(url.pathname);
    const hasBody = request.method !== "GET" && request.method !== "HEAD";
    const rawBody = hasBody ? Buffer.from(await request.arrayBuffer()) : null;

    const headers: Record<string, string> = {};
    request.headers.forEach((value, key) => {
      headers[key] = value;
    });

    const query: Record<string, string> = {};
    url.searchParams.forEach((value, key) => {
      query[key] = value;
    });

    const event = {
      httpMethod: request.method,
      path: pathname,
      headers,
      queryStringParameters: Object.keys(query).length > 0 ? query : null,
      multiValueQueryStringParameters: null,
      body: rawBody && rawBody.length > 0 ? rawBody.toString("base64") : "",
      isBase64Encoded: Boolean(rawBody && rawBody.length > 0),
      requestContext: {
        requestId: "netlify",
        identity: { sourceIp: "127.0.0.1" },
      },
    };

    const result = (await handler(event, {})) as LambdaResult;
    return lambdaResultToResponse(result);
  };
}
