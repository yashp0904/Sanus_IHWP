import type { Route } from "../server";
import { getUsers, getUserById } from "../controllers/userController";

export function getUserRoutes(): Route[] {
  return [
    { method: "GET", path: "/users", handler: getUsers },
    { method: "GET", path: "/users/:id", handler: getUserById },
  ];
}


