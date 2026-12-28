export type PurchaseItem = {
  id: string;
  name: string;
  price: number;
  createdAt: string;
  purchasedAt: string | null;
  categoryId: string | null;
};
