"use client";

import { usePurchaseStore } from "@/stores/purchase-store";

export function BalanceSection() {
  const balance = usePurchaseStore((state) => state.balance);

  return (
    <div className="animate-fade-in-down text-a-card flex items-baseline justify-between bg-[#18243D] pr-14 pb-2 pl-4">
      <span className="text-2xl">Current Balance</span>
      <span className="text-3xl">{balance.toLocaleString("vi-VN")} VND</span>
    </div>
  );
}
