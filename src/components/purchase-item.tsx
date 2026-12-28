"use client";

import { toast } from "sonner";
import { usePurchaseStore } from "@/stores/purchase-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PurchaseItemProps = {
  id: string;
  name: string;
  price: number;
};

export function PurchaseItem({ id, name, price }: PurchaseItemProps) {
  const buyItem = usePurchaseStore((state) => state.buyItem);

  function handleBuy() {
    if (!buyItem(id)) {
      toast.error("Insufficient balance.");
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-medium">{name}</p>
        <Badge variant="secondary">{price.toLocaleString("vi-VN")} VND</Badge>
      </div>

      <Button type="button" variant="outline" onClick={handleBuy}>
        BUY
      </Button>
    </div>
  );
}
