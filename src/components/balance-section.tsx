"use client";

import { useState } from "react";
import { usePurchaseStore } from "@/stores/purchase-store";

export function BalanceSection() {
  const balance = usePurchaseStore((state) => state.balance);
  const setBalance = usePurchaseStore((state) => state.setBalance);

  const [isEditing, setIsEditing] = useState(false);
  const [newBalance, setNewBalance] = useState(String(balance));
  const [error, setError] = useState("");

  function handleEdit() {
    setNewBalance(String(balance));
    setError("");
    setIsEditing(true);
  }

  function handleSave() {
    const parsedBalance = Number(newBalance);

    if (
      newBalance.trim() === "" ||
      !Number.isFinite(parsedBalance) ||
      parsedBalance < 0
    ) {
      setError("Please enter a valid balance.");
      return;
    }

    setBalance(parsedBalance);
    setIsEditing(false);
    setError("");
  }

  function handleCancel() {
    setNewBalance(String(balance));
    setError("");
    setIsEditing(false);
  }

  return (
    <section className="rounded-lg border p-4">
      <p className="text-muted-foreground text-sm">Current Balance</p>

      {isEditing ? (
        <div className="mt-3 space-y-3">
          <input
            type="number"
            min="0"
            step="1"
            value={newBalance}
            onChange={(e) => setNewBalance(e.target.value)}
            className="bg-background w-full rounded-md border px-3 py-2 text-sm"
          />

          {error && <p className="text-destructive text-sm">{error}</p>}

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
      ) : (
        <div className="mt-2 flex items-center justify-between gap-4">
          <p className="text-3xl font-semibold">
            {balance.toLocaleString("vi-VN")} VND
          </p>

          <button
            type="button"
            onClick={handleEdit}
            className="hover:bg-muted rounded-md border px-3 py-1.5 text-sm"
          >
            Edit
          </button>
        </div>
      )}
    </section>
  );
}
