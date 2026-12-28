"use client";

import Link from "next/link";
import { AddPurchaseForm } from "@/components/add-purchase-form";
import { AppLayout } from "@/components/layout/app-layout";
import { EditableBalanceSection } from "@/components/editable-balance-section";
import { EditablePurchaseItem } from "@/components/editable-purchase-item";
import { usePurchaseStore } from "@/stores/purchase-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function EditPage() {
  const items = usePurchaseStore((state) => state.items);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex justify-end">
          <Button
            variant="outline"
            render={<Link href="/" />}
            nativeButton={false}
            role="link"
          >
            Back to Home
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Manage Items</CardTitle>
          </CardHeader>
        </Card>

        <EditableBalanceSection />

        <AddPurchaseForm />

        <Card>
          <CardHeader>
            <CardTitle>Purchase List</CardTitle>
          </CardHeader>

          <CardContent>
            {items.map((item, index) => (
              <div key={item.id}>
                {index > 0 && <Separator />}
                <EditablePurchaseItem
                  id={item.id}
                  name={item.name}
                  price={item.price}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
