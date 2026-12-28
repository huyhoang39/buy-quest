"use client";

import { SubmitEvent, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { usePurchaseStore } from "@/stores/purchase-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AddPurchaseForm() {
  const addItem = usePurchaseStore((state) => state.addItem);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsedPrice = Number(price);

    if (!name.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      toast.error("Please enter a valid item name and price.");
      return;
    }

    addItem(name.trim(), parsedPrice);

    setName("");
    setPrice("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Purchase</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <Label htmlFor="purchase-name">Item name</Label>
            <Input
              id="purchase-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter item name"
              required
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="purchase-price">Price (VND)</Label>
            <Input
              id="purchase-price"
              type="number"
              min="1"
              step="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              required
            />
          </div>

          <Button type="submit">Add</Button>
        </form>
      </CardContent>
    </Card>
  );
}
