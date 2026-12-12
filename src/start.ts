import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const KNOWN_PUBLIC_ROUTES = new Set([
  "/",
  "/work",
  "/about",
  "/photography",
  "/services",
  "/services/brand-identity",
  "/services/logo-design",
  "/services/packaging-design",
  "/services/poster-design",
  "/contact",
  "/archive",
  "/api/contact",
]);

function normalizePathname(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

const errorAndStatusMiddleware = createMiddleware().server(
  async ({ next, pathname, handlerType }) => {
    try {
      const result = await next();
      if (
        handlerType === "router" &&
        !KNOWN_PUBLIC_ROUTES.has(normalizePathname(pathname)) &&
        result.response.status === 200
      ) {
        const html = await result.response.text();
        const headers = new Headers(result.response.headers);
        headers.delete("content-length");
        return {
          ...result,
          response: new Response(html, {
            status: 404,
            statusText: "Not Found",
            headers,
          }),
        };
      }
      return result;
    } catch (error) {
      if (error != null && typeof error === "object" && "statusCode" in error) {
        throw error;
      }
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [errorAndStatusMiddleware],
}));
