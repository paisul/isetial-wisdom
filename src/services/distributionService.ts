import { Distribution } from "@/types";
import { api } from "./api";

export async function listDistributions(): Promise<Distribution[]> {
  const { data } = await api.get("/distributions");
  return data;
}

export async function recordDistribution(
  payload: Omit<Distribution, "id" | "createdAt" | "status">
): Promise<Distribution> {
  const { data } = await api.post("/distributions", payload);
  return data;
}

export async function markDistributed(id: string): Promise<Distribution> {
  const { data } = await api.patch(`/distributions/${id}`, { status: "tersalur" });
  return data;
}
