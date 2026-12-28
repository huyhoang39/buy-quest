"use client";

import { useState } from "react";
import { toast } from "sonner";
import { usePurchaseStore } from "@/stores/purchase-store";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type EditablePurchaseItemProps = {
  id: string;
  name: string;
  price: number;
};

export function EditablePurchaseItem({
  id,
  name,
  price,
}: EditablePurchaseItemProps) {
  const updateItem = usePurchaseStore((state) => state.updateItem);
  const deleteItem = usePurchaseStore((state) => state.deleteItem);

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [editedPrice, setEditedPrice] = useState(String(price));
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  function handleSave() {
    const parsedPrice = Number(editedPrice);

    if (
      !editedName.trim() ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0
    ) {
      toast.error("Please enter a valid name and price.");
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
    deleteItem(id);
    setIsDeleteDialogOpen(false);
  }

  if (isEditing) {
    return (
      <div className="space-y-3 py-3">
        <div className="space-y-1">
          <Label htmlFor={`name-${id}`}>Item name</Label>
          <Input
            id={`name-${id}`}
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor={`price-${id}`}>Price (VND)</Label>
          <Input
            id={`price-${id}`}
            type="number"
            min="1"
            step="1"
            value={editedPrice}
            onChange={(e) => setEditedPrice(e.target.value)}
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
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-medium">{name}</p>
        <Badge variant="secondary">{price.toLocaleString("vi-VN")} VND</Badge>
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </Button>

        <AlertDialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
        >
          <AlertDialogTrigger
            render={<Button type="button" variant="outline" />}
          >
            Delete
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete purchase?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete &quot;{name}&quot;? This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={handleDelete}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
