"use client";

import { useState } from "react";
import { usePurchaseStore } from "@/stores/purchase-store";

type PurchaseItemProps = {
  id: string;
  name: string;
  price: number;
};

export function PurchaseItem({ id, name, price }: PurchaseItemProps) {
  const updateItem = usePurchaseStore((state) => state.updateItem);
  const deleteItem = usePurchaseStore((state) => state.deleteItem);
  const buyItem = usePurchaseStore((state) => state.buyItem);

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [editedPrice, setEditedPrice] = useState(String(price));
  const [error, setError] = useState("");

  function handleSave() {
    const parsedPrice = Number(editedPrice);

    if (
      !editedName.trim() ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0
    ) {
      return;
    }

    updateItem(id, editedName.trim(), parsedPrice);
    setIsEditing(false);
  }

  function handleCancel() {
    setEditedName(name);
    setEditedPrice(String(price));
    setIsEditing(false);
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"?`,
    );

    if (confirmed) {
      deleteItem(id);
    }
  }

  function handleBuy() {
    const success = buyItem(id);

    if (!success) {
      setError("Insufficient balance.");
      return;
    }

    setError("");
  }

  if (isEditing) {
    return (
      <div className="space-y-3 border-b py-3 last:border-b-0">
        <div className="space-y-1">
          <label htmlFor={`name-${id}`} className="text-sm">
            Item name
          </label>

          <input
            id={`name-${id}`}
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            className="bg-background w-full rounded-md border px-3 py-2 text-sm"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor={`price-${id}`} className="text-sm">
            Price (VND)
          </label>

          <input
            id={`price-${id}`}
            type="number"
            min="1"
            step="1"
            value={editedPrice}
            onChange={(e) => setEditedPrice(e.target.value)}
            className="bg-background w-full rounded-md border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="hover:bg-muted rounded-md border px-3 py-1.5 text-sm"
          >
            Save
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="hover:bg-muted rounded-md border px-3 py-1.5 text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 border-b py-3 last:border-b-0">
      <div>
        <p className="font-medium">{name}</p>

        <p className="text-muted-foreground text-sm">
          {price.toLocaleString("vi-VN")} VND
        </p>

        {error && <p className="text-destructive mt-1 text-sm">{error}</p>}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="hover:bg-muted rounded-md border px-3 py-1.5 text-sm"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={handleDelete}
          className="hover:bg-muted rounded-md border px-3 py-1.5 text-sm"
        >
          Delete
        </button>

        <button
          type="button"
          onClick={handleBuy}
          className="hover:bg-muted rounded-md border px-3 py-1.5 text-sm"
        >
          BUY
        </button>
      </div>
    </div>
  );
}
