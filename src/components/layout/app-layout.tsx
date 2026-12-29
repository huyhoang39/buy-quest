import type { ReactNode } from "react";
import { AppHeader } from "../app-header";

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <>
      <AppHeader />

      <main className="mx-auto h-[calc(100svh-160px)] w-full max-w-7xl px-4 py-8">
        {children}
      </main>
    </>
  );
}
