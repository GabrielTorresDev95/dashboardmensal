"use client";

import { Wallet } from "lucide-react";

export function Header() {
  const currentMonth = new Date().toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  return (
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <Wallet className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">FinanceApp</h1>
              <p className="text-sm text-muted-foreground capitalize">
                {currentMonth}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
