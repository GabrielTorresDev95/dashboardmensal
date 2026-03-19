"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface SummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}

export function SummaryCards({
  totalIncome,
  totalExpense,
  balance,
  transactionCount,
}: SummaryCardsProps) {
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="border-border/50 bg-card/50 backdrop-blur">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Receitas
          </CardTitle>
          <div className="rounded-full bg-primary/10 p-2">
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {formatCurrency(totalIncome)}
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <ArrowUpRight className="h-3 w-3 text-primary" />
            Entradas do mês
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Despesas
          </CardTitle>
          <div className="rounded-full bg-destructive/10 p-2">
            <TrendingDown className="h-4 w-4 text-destructive" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {formatCurrency(totalExpense)}
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <ArrowDownRight className="h-3 w-3 text-destructive" />
            Saídas do mês
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Saldo
          </CardTitle>
          <div className={`rounded-full p-2 ${balance >= 0 ? "bg-primary/10" : "bg-destructive/10"}`}>
            <Wallet className={`h-4 w-4 ${balance >= 0 ? "text-primary" : "text-destructive"}`} />
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${balance >= 0 ? "text-primary" : "text-destructive"}`}>
            {formatCurrency(balance)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {transactionCount} transações
          </p>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Taxa de Poupança
          </CardTitle>
          <div className={`rounded-full p-2 ${savingsRate >= 20 ? "bg-primary/10" : "bg-chart-3/10"}`}>
            <TrendingUp className={`h-4 w-4 ${savingsRate >= 20 ? "text-primary" : "text-chart-3"}`} />
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${savingsRate >= 20 ? "text-primary" : "text-chart-3"}`}>
            {savingsRate.toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {savingsRate >= 20 ? "Excelente!" : "Continue economizando"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
