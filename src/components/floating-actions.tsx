"use client";

import { useState } from "react";
import { PlusIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { usePurchaseStore } from "@/stores/purchase-store";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const MOCK_ITEMS = [
  { name: "Wireless Mouse", price: 500_000 },
  { name: "Mechanical Keyboard", price: 1_500_000 },
  { name: "Monitor", price: 4_000_000 },
  { name: "Headphones", price: 2_000_000 },
  { name: "Desk Lamp", price: 350_000 },
  { name: "Office Chair", price: 3_000_000 },
  { name: "USB Hub", price: 250_000 },
  { name: "Webcam", price: 900_000 },
  { name: "External SSD", price: 1_800_000 },
  { name: "Laptop Stand", price: 400_000 },
  { name: "Microphone", price: 1_200_000 },
  { name: "Desk Mat", price: 200_000 },
];

export function FloatingActions() {
  const addItem = usePurchaseStore((state) => state.addItem);
  const deleteAllItems = usePurchaseStore((state) => state.deleteAllItems);
  const addBalance = usePurchaseStore((state) => state.addBalance);
  const [isOpen, setIsOpen] = useState(false);

  function handleGenerateMockData() {
    const count = Math.floor(Math.random() * 6) + 5;
    const shuffledItems = [...MOCK_ITEMS];

    for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffledItems[index], shuffledItems[randomIndex]] = [
        shuffledItems[randomIndex],
        shuffledItems[index],
      ];
    }

    const selectedItems = shuffledItems.slice(0, count);

    selectedItems.forEach((item) => {
      addItem(item.name, item.price);
    });

    toast.success(`${count} mock items generated.`);
    setIsOpen(false);
  }

  function deleteAllData() {
    deleteAllItems();

    toast.success(`All items deleted.`);
    setIsOpen(false);
  }

  function add1Million() {
    addBalance(1000000);

    toast.success(`Add 1,000,000 to the balance.`);
    setIsOpen(false);
  }

  return (
    <div className="fixed right-6 bottom-6 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          render={
            <Button
              size="icon-lg"
              aria-label={isOpen ? "Close quick actions" : "Open quick actions"}
              aria-expanded={isOpen}
              className="size-12 rounded-full shadow-lg"
            />
          }
        >
          {isOpen ? (
            <XIcon aria-hidden="true" />
          ) : (
            <PlusIcon aria-hidden="true" />
          )}
        </PopoverTrigger>
        <PopoverContent align="end" side="top" className="w-56">
          <PopoverHeader>
            <PopoverTitle>Quick Actions</PopoverTitle>
          </PopoverHeader>

          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleGenerateMockData}
          >
            Generate Mock Data
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={deleteAllData}
          >
            Delete All Data
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={add1Million}
          >
            Add 1 million to the balance
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
