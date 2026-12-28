import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { PurchaseItem } from "@/types/purchase";

type PurchaseStore = {
  balance: number;
  items: PurchaseItem[];
  addItem: (name: string, price: number) => void;
  updateItem: (id: string, name: string, price: number) => void;
  deleteItem: (id: string) => void;
  deleteAllItems: () => void;
  buyItem: (id: string) => boolean;
  setBalance: (balance: number) => void;
  addBalance: (balance: number) => void;
};

export const usePurchaseStore = create<PurchaseStore>()(
  persist(
    (set, get) => ({
      balance: 0,
      items: [],

      addItem: (name, price) =>
        set((state) => ({
          items: [
            ...state.items,
            {
              id: crypto.randomUUID(),
              name,
              price,
              createdAt: new Date().toISOString(),
              purchasedAt: null,
              categoryId: null,
            },
          ],
        })),

      updateItem: (id, name, price) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, name, price } : item,
          ),
        })),

      deleteItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      deleteAllItems: () =>
        set({
          items: [],
        }),

      buyItem: (id) => {
        const state = get();
        const item = state.items.find((item) => item.id === id);

        if (!item || item.purchasedAt !== null || item.price > state.balance) {
          return false;
        }

        const purchasedAt = new Date().toISOString();

        set((state) => ({
          balance: state.balance - item.price,
          items: state.items.map((item) =>
            item.id === id ? { ...item, purchasedAt } : item,
          ),
        }));

        return true;
      },

      setBalance: (balance) => set({ balance }),

      addBalance: (additive) =>
        set((state) => ({
          balance: state.balance + additive,
        })),
    }),
    {
      name: "buyquest-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        balance: state.balance,
        items: state.items,
      }),
      skipHydration: true,
    },
  ),
);
