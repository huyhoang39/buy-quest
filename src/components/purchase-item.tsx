"use client";

import { useState } from "react";
import { Package } from "lucide-react";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { usePurchaseStore } from "@/stores/purchase-store";
import type { PurchaseItem as PurchaseItemType } from "@/types/purchase";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type PurchaseItemProps = {
  item: PurchaseItemType;
};

type DialogMode = "confirm" | "success" | null;

export function PurchaseItem({ item }: PurchaseItemProps) {
  const [dialogMode, setDialogMode] = useState<DialogMode>(null);

  const balance = usePurchaseStore((state) => state.balance);
  const buyItem = usePurchaseStore((state) => state.buyItem);

  const isPurchased = item.purchasedAt !== null;
  const canAfford = balance >= item.price;

  const progress = isPurchased
    ? 100
    : item.price > 0
      ? Math.min(balance / item.price, 1) * 100
      : 0;

  const progressText = isPurchased
    ? `${item.price.toLocaleString("vi-VN")} / ${item.price.toLocaleString("vi-VN")} VND`
    : `${balance.toLocaleString("vi-VN")} / ${item.price.toLocaleString("vi-VN")} VND`;

  function handleConfirmPurchase() {
    const success = buyItem(item.id);

    if (!success) {
      toast.error("Unable to complete purchase. Please check your balance.");
      setDialogMode(null);
      return;
    }

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.7 },
    });

    setDialogMode("success");
  }

  return (
    <AlertDialog
      open={dialogMode !== null}
      onOpenChange={(open) => {
        if (!open) setDialogMode(null);
      }}
    >
      <div className="flex items-center gap-3 py-4">
        {/* Category icon */}
        <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-md">
          <Package className="text-muted-foreground size-5" />
        </div>

        {/* Item information */}
        <div className="min-w-0 flex-1 space-y-2">
          <p className="font-medium">{item.name}</p>

          <div className="relative">
            <Progress value={progress} className="gap-0" />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-medium">
              {progressText}
            </span>
          </div>
        </div>

        {/* Fixed-width action area */}
        <div className="flex w-36 shrink-0 justify-end">
          {isPurchased && item.purchasedAt ? (
            <p className="text-muted-foreground w-full text-right text-xs whitespace-nowrap">
              Purchased on{" "}
              {new Date(item.purchasedAt).toLocaleDateString("vi-VN")}
            </p>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled={!canAfford}
              onClick={() => setDialogMode("confirm")}
            >
              Buy
            </Button>
          )}
        </div>
      </div>

      <AlertDialogContent>
        {dialogMode === "confirm" && (
          <>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm purchase?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to buy <strong>{item.name}</strong> for{" "}
                <strong>{item.price.toLocaleString("vi-VN")} VND</strong>?
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmPurchase}>
                Confirm
              </AlertDialogAction>
            </AlertDialogFooter>
          </>
        )}

        {dialogMode === "success" && (
          <>
            <AlertDialogHeader className="flex flex-col items-center gap-3 py-3 text-center">
              <div
                className="mx-auto text-6xl leading-none"
                role="img"
                aria-label="Excited face"
              >
                🤩
              </div>

              <AlertDialogTitle className="mx-auto text-center">
                Yay, you bought the{" "}
                <span className="text-primary">{item.name}</span>. Congrats!
              </AlertDialogTitle>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogAction
                className="w-full"
                onClick={() => setDialogMode(null)}
              >
                Awesome!
              </AlertDialogAction>
            </AlertDialogFooter>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
