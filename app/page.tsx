"use client";

import { Dashboard } from "@/components/Dashboard";
import { Jobs } from "@/components/Jobs";
import { MainLayout } from "@/components/MainLayout";
import { MarketplacePage } from "@/components/Marketplace";
import { TransactionsPage } from "@/components/Transactions";
import { useState } from "react";

export default function Home() {
  type PageID = "dashboard" | "jobs" | "marketplace" | "transactions";
  const [currentPage, setCurrentPage] = useState<
    "dashboard" | "jobs" | "marketplace" | "transactions"
  >("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "jobs":
        return <Jobs />;
      case "marketplace":
        return <MarketplacePage />;
      case "transactions":
        return <TransactionsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <MainLayout
      currentPage={currentPage}
      onPageChange={(page) => setCurrentPage(page as PageID)}
    >
      {renderPage()}
    </MainLayout>
  );
}
