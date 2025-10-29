import type { Handler } from "../server";
import { listUsers, findUserById } from "../repositories/userRepository";

export const getUsers: Handler = async () => ({
  statusCode: 200,
  body: { users: await listUsers() },
});

export const getUserById: Handler = async (req) => {
  const { id } = req.params;
  const user = await findUserById(id);
  return {
    statusCode: user ? 200 : 404,
    body: user ? { user } : { error: "User not found" },
  };
};


