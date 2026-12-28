"use client";

import { usePurchaseStore } from "@/stores/purchase-store";
import { PurchaseItem } from "./purchase-item";

export function PurchaseList() {
  const items = usePurchaseStore((state) => state.items);

  return (
    <section className="rounded-lg border p-4">
      <h2 className="text-lg font-semibold">Purchase List</h2>

      <div className="mt-2">
        {items.map((item) => (
          <PurchaseItem
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}
