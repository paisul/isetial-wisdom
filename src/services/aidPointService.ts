import { AidPoint } from "@/types";
import { api } from "./api";

export async function listAidPoints(): Promise<AidPoint[]> {
  const { data } = await api.get("/aid-points");
  return data;
}

export async function createAidPoint(
  payload: Omit<AidPoint, "id">
): Promise<AidPoint> {
  const { data } = await api.post("/aid-points", payload);
  return data;
}

export async function updateAidPoint(
  id: string,
  payload: Partial<Omit<AidPoint, "id">>
): Promise<AidPoint> {
  const { data } = await api.patch(`/aid-points/${id}`, payload);
  return data;
}
