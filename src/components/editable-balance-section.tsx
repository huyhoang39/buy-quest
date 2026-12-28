"use client";

import { useState } from "react";
import { toast } from "sonner";
import { usePurchaseStore } from "@/stores/purchase-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function EditableBalanceSection() {
  const balance = usePurchaseStore((state) => state.balance);
  const setBalance = usePurchaseStore((state) => state.setBalance);

  const [isEditing, setIsEditing] = useState(false);
  const [newBalance, setNewBalance] = useState(String(balance));

  function handleEdit() {
    setNewBalance(String(balance));
    setIsEditing(true);
  }

  function handleSave() {
    const parsedBalance = Number(newBalance);

    if (
      newBalance.trim() === "" ||
      !Number.isFinite(parsedBalance) ||
      parsedBalance < 0
    ) {
      toast.error("Please enter a valid balance.");
      return;
    }

    setBalance(parsedBalance);
    setIsEditing(false);
  }

  function handleCancel() {
    setNewBalance(String(balance));
    setIsEditing(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Balance</CardTitle>
      </CardHeader>

      <CardContent>
        {isEditing ? (
          <div className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="balance-input">Balance (VND)</Label>
              <Input
                id="balance-input"
                type="number"
                min="0"
                step="1"
                value={newBalance}
                onChange={(e) => setNewBalance(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Button type="button" onClick={handleSave}>
                Save
              </Button>

              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <p className="text-3xl font-semibold">
              {balance.toLocaleString("vi-VN")} VND
            </p>

            <Button type="button" variant="outline" onClick={handleEdit}>
              Edit
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
