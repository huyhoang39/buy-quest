"use client";

import { usePurchaseStore } from "@/stores/purchase-store";
import { SubmitEvent, useState } from "react";

export function AddPurchaseForm() {
  const addItem = usePurchaseStore((state) => state.addItem);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsedPrice = Number(price);

    if (!name.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      return;
    }

    addItem(name.trim(), parsedPrice);

    setName("");
    setPrice("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border p-4">
      <h2 className="font-semibold">Add Purchase</h2>

      <div className="space-y-1">
        <label htmlFor="purchase-name" className="text-sm">
          Item name
        </label>

        <input
          id="purchase-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter item name"
          className="bg-background w-full rounded-md border px-3 py-2 text-sm"
          required
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="purchase-price" className="text-sm">
          Price (VND)
        </label>

        <input
          id="purchase-price"
          type="number"
          min="1"
          step="1"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
          className="bg-background w-full rounded-md border px-3 py-2 text-sm"
          required
        />
      </div>

      <button
        type="submit"
        className="hover:bg-muted rounded-md border px-4 py-2 text-sm"
      >
        Add
      </button>
    </form>
  );
}
