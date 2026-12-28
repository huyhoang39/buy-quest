import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { PurchaseItem } from "@/types/purchase";

type PurchaseStore = {
  balance: number;
  items: PurchaseItem[];
  addItem: (name: string, price: number) => void;
  updateItem: (id: string, name: string, price: number) => void;
  deleteItem: (id: string) => void;
  buyItem: (id: string) => boolean;
  setBalance: (balance: number) => void;
};

export const usePurchaseStore = create<PurchaseStore>()(
  persist(
    (set, get) => ({
      balance: 5_000_000,
      items: [
        {
          id: "1",
          name: "Mechanical Keyboard",
          price: 1_500_000,
        },
        {
          id: "2",
          name: "Headphones",
          price: 2_000_000,
        },
        {
          id: "3",
          name: "Monitor",
          price: 4_000_000,
        },
      ],
      addItem: (name, price) =>
        set((state) => ({
          items: [
            ...state.items,
            {
              id: crypto.randomUUID(),
              name,
              price,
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
      buyItem: (id) => {
        const state = get();
        const item = state.items.find((item) => item.id === id);

        if (!item || item.price > state.balance) {
          return false;
        }

        set((state) => ({
          balance: state.balance - item.price,
          items: state.items.filter((item) => item.id !== id),
        }));

        return true;
      },
      setBalance: (balance) => set({ balance }),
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
