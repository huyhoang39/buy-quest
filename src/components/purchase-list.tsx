"use client";

import { useEffect, useState } from "react";
import { usePurchaseStore } from "@/stores/purchase-store";
import type { PurchaseItem as PurchaseItemType } from "@/types/purchase";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PurchaseItem } from "./purchase-item";

function sortPurchaseItems(items: PurchaseItemType[]) {
  const unpurchasedItems = items.filter((item) => item.purchasedAt === null);

  const purchasedItems = items.filter((item) => item.purchasedAt !== null);
  // .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  return [...unpurchasedItems, ...purchasedItems];
}

export function PurchaseList() {
  const items = usePurchaseStore((state) => state.items);

  const [orderedIds, setOrderedIds] = useState<string[] | null>(null);

  // Initialize the display order after Zustand hydration.
  useEffect(() => {
    const initializeOrder = () => {
      const currentItems = usePurchaseStore.getState().items;
      const sortedItems = sortPurchaseItems(currentItems);

      setOrderedIds(sortedItems.map((item) => item.id));
    };

    const unsubscribe =
      usePurchaseStore.persist.onFinishHydration(initializeOrder);

    if (usePurchaseStore.persist.hasHydrated()) {
      initializeOrder();
    }

    return unsubscribe;
  }, []);

  const displayItems =
    orderedIds === null
      ? []
      : orderedIds
          .map((id) => items.find((item) => item.id === id))
          .filter((item): item is PurchaseItemType => item !== undefined);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Purchase List</CardTitle>
      </CardHeader>

      <CardContent>
        {displayItems.map((item, index) => (
          <div key={item.id}>
            {index > 0 && <Separator />}
            <PurchaseItem item={item} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
