"use client";

import useSWR from "swr";
import { Header } from "@/components/dashboard/header";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { ExpenseChart } from "@/components/dashboard/expense-chart";
import { IncomeChart } from "@/components/dashboard/income-chart";
import { TransactionList } from "@/components/dashboard/transaction-list";
import { AddTransactionDialog } from "@/components/dashboard/add-transaction-dialog";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: string;
  category: string;
  date: string;
}

interface Summary {
  total_income: number;
  total_expense: number;
  balance: number;
  expenses_by_category: Record<string, number>;
  income_by_category: Record<string, number>;
  transaction_count: number;
}

interface Categories {
  income: string[];
  expense: string[];
}

const API_URL = "http://127.0.0.1:8000";

const fetcher = async (url: string) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Erro ${res.status}: ${res.statusText}`);
  }

  return res.json();
};

export default function DashboardPage() {
  const {
    data: transactions,
    error: transactionsError,
    mutate: mutateTransactions,
  } = useSWR<Transaction[]>(`${API_URL}/transactions`, fetcher);

  const {
    data: summary,
    error: summaryError,
    mutate: mutateSummary,
  } = useSWR<Summary>(`${API_URL}/summary`, fetcher);

  const {
    data: categories,
    error: categoriesError,
  } = useSWR<Categories>(`${API_URL}/categories`, fetcher);

  const handleRefresh = () => {
    mutateTransactions();
    mutateSummary();
  };

  const handleDeleteTransaction = (id: string) => {
    if (transactions) {
      mutateTransactions(
        transactions.filter((t) => t.id !== id),
        false
      );
      mutateSummary();
    }
  };

  const hasError = transactionsError || summaryError || categoriesError;
  const isLoading = !transactions || !summary || !categories;

  if (hasError) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <p className="text-lg font-semibold">Erro ao carregar os dados</p>
              <p className="mt-4 text-muted-foreground">
                Verifique se o backend está rodando em http://127.0.0.1:8000
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Carregando dados...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Visão Geral
              </h2>
              <p className="text-muted-foreground">
                Acompanhe suas finanças em tempo real
              </p>
            </div>
            <AddTransactionDialog
              categories={categories}
              onSuccess={handleRefresh}
            />
          </div>

          <SummaryCards
            totalIncome={summary.total_income}
            totalExpense={summary.total_expense}
            balance={summary.balance}
            transactionCount={summary.transaction_count}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <ExpenseChart expensesByCategory={summary.expenses_by_category} />
            <IncomeChart incomeByCategory={summary.income_by_category} />
          </div>

          <TransactionList
            transactions={transactions}
            onDelete={handleDeleteTransaction}
          />
        </div>
      </main>

      <footer className="border-t border-border/50 mt-12">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            FinanceApp - Controle suas finanças com facilidade
          </p>
        </div>
      </footer>
    </div>
  );
}