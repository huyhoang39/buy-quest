"use client";

import { usePurchaseStore } from "@/stores/purchase-store";
import type { PurchaseItem as PurchaseItemType } from "@/types/purchase";
import { useEffect, useState } from "react";

import { PurchaseItem } from "./purchase-item";

function sortPurchaseItems(items: PurchaseItemType[], balance: number) {
  const purchasableItems = items.filter(
    (item) => item.purchasedAt === null && item.price <= balance,
  );
  const unpurchasableItems = items.filter(
    (item) => item.purchasedAt === null && item.price > balance,
  );

  const purchasedItems = items.filter((item) => item.purchasedAt !== null);
  // .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  return [...purchasableItems, ...unpurchasableItems, ...purchasedItems];
}

export function PurchaseList() {
  const items = usePurchaseStore((state) => state.items);
  const balance = usePurchaseStore((state) => state.balance);

  const [orderedIds, setOrderedIds] = useState<string[] | null>(null);

  // Initialize the display order after Zustand hydration.
  useEffect(() => {
    const initializeOrder = () => {
      const currentItems = usePurchaseStore.getState().items;
      const sortedItems = sortPurchaseItems(currentItems, balance);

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
    <div className="animate-fade-in-up mt-5 max-h-[calc(100%-64px)] max-w-full flex-1">
      <div className="grid max-h-full w-[calc(100%+24px)] scrollbar-gutter-stable gap-3 overflow-y-auto pr-4">
        {displayItems.map((item) => (
          <div key={item.id}>
            <PurchaseItem item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
