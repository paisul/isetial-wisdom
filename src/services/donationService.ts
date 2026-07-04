import { Deposit } from "@/types";
import { api } from "./api";

export async function createDeposit(payload: {
  amount: number;
  method: Deposit["method"];
}): Promise<Deposit> {
  const { data } = await api.post("/deposits", payload);
  return data;
}

export async function listMyDeposits(): Promise<Deposit[]> {
  const { data } = await api.get("/deposits/me");
  return data;
}
