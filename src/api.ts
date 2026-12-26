
import type { Equipment } from "./types";

// ดึงรายการอุปกรณ์
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");

  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }

  return res.json();
}

// ตรวจสอบ Response จาก Server
async function checkResponse(res: Response): Promise<void> {
  if (!res.ok) {
    const body: { message?: string } = await res.json();
    throw new Error(body.message ?? "เกิดข้อผิดพลาด");
  }
}

// เพิ่มอุปกรณ์
export async function addRequest(name: string) {
  const res = await fetch("/api/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  await checkResponse(res);
  return res.json();
}

// ยืมอุปกรณ์
export async function borrowRequest(id: number, userId: string) {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });

  await checkResponse(res);
}

// คืนอุปกรณ์
export async function returnRequest(id: number) {
  const res = await fetch(`/api/items/${id}/return`, {
    method: "POST",
  });

  await checkResponse(res);
}

// ลบอุปกรณ์
export async function removeRequest(id: number) {
  const res = await fetch(`/api/items/${id}`, {
    method: "DELETE",
  });

  await checkResponse(res);
}
