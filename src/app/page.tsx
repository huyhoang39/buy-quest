import { AppLayout } from "@/components/layout/app-layout";
import { AddPurchaseForm } from "@/components/add-purchase-form";
import { BalanceSection } from "@/components/balance-section";
import { PurchaseList } from "@/components/purchase-list";

export default function Home() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <BalanceSection />

        <AddPurchaseForm />

        <PurchaseList />
      </div>
    </AppLayout>
  );
}
