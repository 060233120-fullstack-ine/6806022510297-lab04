// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้
// อุปกรณ์หนึ่งแถว
import type { Equipment } from "../types";
import "./EquipmentRow.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  borrowRequest,
  returnRequest,
  removeRequest,
} from "../api";
import { USER_ID } from "../user";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const free = item.status === "available";
  const queryClient = useQueryClient();

  // Mutation สำหรับยืม
  const borrow = useMutation({
    mutationFn: (id: number) => borrowRequest(id, USER_ID),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  // Mutation สำหรับคืน
  const giveBack = useMutation({
    mutationFn: returnRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  // Mutation สำหรับลบ
  const remove = useMutation({
    mutationFn: removeRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  return (
    <li className={free ? "row free" : "row busy"}>
      {item.name} · {free ? "ว่าง" : `${item.borrowedBy ?? "-"}ยืม`}

      {free ? (
        <button
          type="button"
          disabled={borrow.isPending}
          onClick={() => borrow.mutate(item.id)}
        >
          ยืม
        </button>
      ) : (
        <button
          type="button"
          disabled={giveBack.isPending}
          onClick={() => giveBack.mutate(item.id)}
        >
          คืน
        </button>
      )}

      <button
        type="button"
        disabled={remove.isPending}
        onClick={() => remove.mutate(item.id)}
      >
        ลบ
      </button>

      {/* แสดงข้อความเมื่อเกิดข้อผิดพลาด */}
      {borrow.isError && (
        <span role="alert">{borrow.error.message}</span>
      )}

      {giveBack.isError && (
        <span role="alert">{giveBack.error.message}</span>
      )}

      {remove.isError && (
        <span role="alert">{remove.error.message}</span>
      )}
    </li>
  );
}