"use client";

import { useEffect } from "react";
import { usePurchaseStore } from "@/stores/purchase-store";

export function PurchaseStoreHydration() {
  useEffect(() => {
    void usePurchaseStore.persist.rehydrate();
  }, []);

  return null;
}
