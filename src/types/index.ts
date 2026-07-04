export type Role = "admin" | "sponsor" | "relawan";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AidPoint {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  status: "aktif" | "nonaktif";
  stokBantuan: number;
}

export interface Deposit {
  id: string;
  sponsorId: string;
  amount: number;
  method: "transfer_bank" | "e_wallet" | "tunai";
  createdAt: string;
  status: "pending" | "terverifikasi" | "ditolak";
}

export interface Distribution {
  id: string;
  aidPointId: string;
  relawanId: string;
  penerima: string;
  jumlahBantuan: number;
  catatan?: string;
  createdAt: string;
  status: "tersalur" | "dijadwalkan";
}
