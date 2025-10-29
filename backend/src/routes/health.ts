import type { Handler, Route } from "../server";

const healthHandler: Handler = () => ({
  statusCode: 200,
  body: { status: "ok" },
});

export function getHealthRoute(): Route {
  return {
    method: "GET",
    path: "/health",
    handler: healthHandler,
  };
}


