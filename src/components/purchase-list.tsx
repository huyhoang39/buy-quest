"use client";

import { usePurchaseStore } from "@/stores/purchase-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PurchaseItem } from "./purchase-item";

export function PurchaseList() {
  const items = usePurchaseStore((state) => state.items);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Purchase List</CardTitle>
      </CardHeader>

      <CardContent>
        {items.map((item, index) => (
          <div key={item.id}>
            {index > 0 && <Separator />}
            <PurchaseItem id={item.id} name={item.name} price={item.price} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
