import type { User } from "../models/User";

const MOCK_USERS: User[] = [
  { id: "u_001", name: "Aarav", email: "aarav@example.com" },
  { id: "u_002", name: "Diya", email: "diya@example.com" },
  { id: "u_003", name: "Kabir", email: "kabir@example.com" },
];

export function listUsers(): Promise<User[]> {
  return Promise.resolve([...MOCK_USERS]);
}

export function findUserById(id: string): Promise<User | null> {
  const user = MOCK_USERS.find((u) => u.id === id) || null;
  return Promise.resolve(user);
}


