// Lightweight placeholder HTTP server factory (no side effects, not started by default)
// This does not import external packages, so it stays standalone.

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

export interface Request {
  path: string;
  method: HttpMethod;
  params: Record<string, string>;
  query: Record<string, string | string[]>;
  body?: unknown;
}

export interface Response<T = unknown> {
  statusCode: number;
  headers?: Record<string, string>;
  body?: T;
}

export type Handler = (req: Request) => Promise<Response> | Response;

export interface Route {
  method: HttpMethod;
  path: string;
  handler: Handler;
}

export interface Server {
  routes: Route[];
  use(route: Route): void;
  listRoutes(): Route[];
  listen(port: number): { close: () => void };
}

export function createServer(): Server {
  const routes: Route[] = [];

  return {
    routes,
    use(route: Route) {
      routes.push(route);
    },
    listRoutes() {
      return [...routes];
    },
    // Placeholder listen - does not start a real server
    listen(port: number) {
      // In a real server we would bind to a port and start handling requests.
      // Here we just simulate a handle with a close method for demonstration.
      const handle = { close: () => void port };
      return handle;
    },
  };
}


