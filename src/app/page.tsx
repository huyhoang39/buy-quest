import { BalanceSection } from "@/components/balance-section";
import { AppLayout } from "@/components/layout/app-layout";
import { PurchaseList } from "@/components/purchase-list";

export default function Home() {
  return (
    <AppLayout>
      <div className="flex h-full flex-col">
        <BalanceSection />
        <PurchaseList />
      </div>
    </AppLayout>
  );
}
