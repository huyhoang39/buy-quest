"use client";

import { usePurchaseStore } from "@/stores/purchase-store";
import type { PurchaseItem as PurchaseItemType } from "@/types/purchase";
import confetti from "canvas-confetti";
import { Package } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogConfirm,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import { CompleteButton } from "./complete-button";
import { Input } from "./ui/input";

type PurchaseItemProps = {
  item: PurchaseItemType;
};

type DialogMode = "confirm" | "success" | null;

export function PurchaseItem({ item }: PurchaseItemProps) {
  const [dialogMode, setDialogMode] = useState<DialogMode>(null);

  const balance = usePurchaseStore((state) => state.balance);
  const buyItem = usePurchaseStore((state) => state.buyItem);

  const confirmInputRef = useRef<HTMLInputElement>(null);

  const isPurchased = item.purchasedAt !== null;
  const canAfford = balance >= item.price;

  const progress = isPurchased
    ? 100
    : item.price > 0
      ? Math.min(balance / item.price, 1) * 100
      : 0;

  const progressText = isPurchased
    ? `${item.price.toLocaleString("vi-VN")} / ${item.price.toLocaleString("vi-VN")}`
    : `${balance.toLocaleString("vi-VN")} / ${item.price.toLocaleString("vi-VN")}`;

  function handleConfirmPurchase() {
    const inputValue = confirmInputRef.current?.value;
    if (inputValue !== item.name) {
      // TODO: add notification when unable to purchase
      return;
    }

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
    <Dialog
      open={dialogMode !== null}
      onOpenChange={(open) => {
        if (!open) setDialogMode(null);
      }}
    >
      <div className="flex w-full">
        {/* Category icon */}
        <div className="bg-a-card flex flex-1 items-center gap-4 px-4 py-4">
          <Package className="text-muted-foreground size-15" />

          {/* Item information */}
          <div className="min-w-0 flex-1 space-y-3">
            <p className="text-2xl font-medium">{item.name}</p>

            <div className="relative">
              <Progress value={progress} className="gap-0" />
              <span className="font-inter pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-medium">
                {progressText}
              </span>
            </div>
          </div>
        </div>

        {/* Fixed-width action area */}
        <div className="bg-a-card-tail relative flex w-36 shrink-0 items-center justify-center py-2">
          {isPurchased && item.purchasedAt ? (
            <>
              <Image
                className="h-23 w-32"
                alt="purchase-complete"
                src="/images/purchase-complete.webp"
                width={128}
                height={92}
              />
              <span className="text-muted bg-muted-foreground font-inter absolute block w-full text-center text-base whitespace-nowrap">
                {new Date(item.purchasedAt).toLocaleDateString("vi-VN")}
              </span>
            </>
          ) : !canAfford ? (
            <>
              <Image
                className="size-23"
                alt="purchase-unavailable"
                src="/images/purchase-unavailable.webp"
                width={92}
                height={92}
              />
              <span className="text-a-card absolute text-2xl whitespace-nowrap">
                {progress.toFixed(1)}%
              </span>
            </>
          ) : (
            <CompleteButton
              disabled={!canAfford}
              onClick={() => setDialogMode("confirm")}
            />
          )}
        </div>
      </div>

      <DialogContent>
        {dialogMode === "confirm" && (
          <>
            <DialogHeader>
              <DialogTitle>Confirm purchase?</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-5 p-5 pb-0">
              <div>
                This action can't be undone so make sure that you've already
                purchased the item before you confirm.
              </div>
              <div>
                Please type{" "}
                <span className="text-a-hightlight">'{item.name}'</span> to
                confirm you have already purchased the item.
              </div>
              <Input type="text" ref={confirmInputRef} />
            </div>

            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
              <DialogConfirm onClick={handleConfirmPurchase}>
                Confirm
              </DialogConfirm>
            </DialogFooter>
          </>
        )}

        {dialogMode === "success" && (
          <>
            <div className="px-5 pt-3 pb-0">
              <div className="text-center text-2xl">You obtained</div>
              <div className="text-a-hightlight py-10 text-center text-4xl">
                {item.name}
              </div>
            </div>

            <DialogFooter>
              <DialogConfirm onClick={() => setDialogMode(null)}>
                Awesome!
              </DialogConfirm>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
