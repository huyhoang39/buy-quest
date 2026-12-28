"use client";

import { usePurchaseStore } from "@/stores/purchase-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BalanceSection() {
  const balance = usePurchaseStore((state) => state.balance);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Balance</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-3xl font-semibold">
          {balance.toLocaleString("vi-VN")} VND
        </p>
      </CardContent>
    </Card>
  );
}
