import Link from "next/link";
import { AppLayout } from "@/components/layout/app-layout";
import { BalanceSection } from "@/components/balance-section";
import { PurchaseList } from "@/components/purchase-list";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex justify-end">
          <Button
            variant="outline"
            render={<Link href="/edit" />}
            nativeButton={false}
            role="link"
          >
            Manage Items
          </Button>
        </div>

        <BalanceSection />

        <PurchaseList />
      </div>
    </AppLayout>
  );
}
