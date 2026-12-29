import type { ReactNode } from "react";

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">BuyQuest</h1>

          <p className="text-muted-foreground mt-1 text-sm">
            Manage your planned purchases
          </p>
        </div>
      </header>

      {children}
    </main>
  );
}
