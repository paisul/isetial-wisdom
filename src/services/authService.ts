import { User } from "@/types";
import { api } from "./api";

export async function login(email: string, password: string): Promise<{ user: User; token: string }> {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
}

export async function register(payload: {
  name: string;
  email: string;
  password: string;
  role: User["role"];
}): Promise<{ user: User; token: string }> {
  const { data } = await api.post("/auth/register", payload);
  return data;
}
