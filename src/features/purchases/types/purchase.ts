export interface PurchaseItem {
  id: string;
  name: string;
  price: number;
  isPurchased: boolean;
  createdAt: number;
}

export interface PurchaseStore {
  items: PurchaseItem[];
  currentMoney: number;
}
