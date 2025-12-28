"use client";

import React from "react";

interface NetWorthData {
  netWorth: number;
  totalAssets: number;
  totalLiabilities: number;
}

interface SummaryCard {
  label: string;
  value: string;
  subLabel?: string;
  subValue?: string;
  status?: "healthy" | "warning" | "danger";
}

interface WelcomeSectionProps {
  businessName?: string;
  lastLogin?: string;
  netWorthData?: NetWorthData;
  summaryCards?: SummaryCard[];
}

const defaultNetWorthData: NetWorthData = {
  netWorth: 3200000,
  totalAssets: 2800000,
  totalLiabilities: 300000,
};

const defaultSummaryCards: SummaryCard[] = [
  {
    label: "Total Balance",
    value: "R 1.2M",
    subLabel: "12% raise this month",
    status: "healthy",
  },
  {
    label: "30 day outlook",
    value: "R 1259K",
    subLabel: "Healthy",
    status: "healthy",
  },
  {
    label: "Pending approvals",
    value: "4",
    subLabel: "Action required",
    status: "danger",
  },
  {
    label: "Overdue invoices",
    value: "2",
    subLabel: "R 12.3K outstanding",
    status: "warning",
  },
];

const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `R ${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `R ${(value / 1000).toFixed(1)}K`;
  }
  return `R ${value.toFixed(2)}`;
};

export default function WelcomeSection({
  businessName = "ABC plumbing (PTY) Ltd",
  lastLogin = "Last login dd/mm/yyyy, hh:mm",
  netWorthData = defaultNetWorthData,
  summaryCards = defaultSummaryCards,
}: WelcomeSectionProps) {
  const { netWorth, totalAssets, totalLiabilities } = netWorthData;

  // Calculate percentages for the donut chart
  const total = totalAssets + totalLiabilities;
  const assetsPercentage = (totalAssets / total) * 100;
  const liabilitiesPercentage = (totalLiabilities / total) * 100;

  // SVG donut chart calculations
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const assetsOffset = 0;
  const liabilitiesOffset = circumference * (1 - assetsPercentage / 100);

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-5 text-white">
        <p className="text-sm md:text-base">Welcome back</p>
        <h1 className="text-xl md:text-2xl">{businessName}</h1>
        <p className="text-xs md:text-sm text-white mt-1">{lastLogin}</p>
      </div>

      {/* Cards Row - Net Worth + Summary Cards */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Net Worth Card */}
        <div className="bg-background rounded-xl p-4 sm:p-5 flex flex-1 flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full md:w-auto md:min-w-[280px]">
          {/* Donut Chart */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex-shrink-0">
            <svg
              className="w-full h-full transform -rotate-90"
              viewBox="0 0 100 100"
            >
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="#23C1FF"
                strokeWidth="20"
              />
              {/* Assets segment (light blue) */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="#BFDCFC"
                strokeWidth="20"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - assetsPercentage / 100)}
                // strokeLinecap="round"
              />
              {/* Liabilities segment (cyan) */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="#23C1FF"
                strokeWidth="20"
                strokeDasharray={circumference}
                strokeDashoffset={
                  circumference * (1 - liabilitiesPercentage / 100)
                }
                transform={`rotate(${assetsPercentage * 3.6} 50 50)`}
                // strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm text-neutral-950">Net worth</span>
              <span className="text-base font-medium text-neutral-950">
                {formatCurrency(netWorth)}
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="sm:flex-col gap-4 sm:gap-2 sm:space-y-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 -mt-1 rounded-full bg-[#BFDCFC]"></span>
                <span className="text-xs sm:text-sm text-neutral-950">Total Assets</span>
              </div>
              <span className="text-sm sm:text-base md:text-lg font-medium text-neutral-950 block pl-4">
                {formatCurrency(totalAssets)}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 -mt-1 rounded-full bg-[#23C1FF]"></span>
                <span className="text-xs sm:text-sm text-neutral-950">
                  Total Liabilities
                </span>
              </div>
              <span className="text-sm sm:text-base md:text-lg font-medium text-neutral-950 block pl-4">
                {formatCurrency(totalLiabilities)}
              </span>
            </div>
          </div>
        </div>

        {/* Summary Cards - 2x2 Grid */}
        <div className="flex-1 grid grid-cols-2 gap-2 sm:gap-4">
          {summaryCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 flex flex-col justify-between min-h-[80px] sm:min-h-[90px]"
            >
              <span className="text-[10px] sm:text-xs text-neutral-950">{card.label}</span>
              <div>
                <span className="text-sm sm:text-base md:text-lg font-medium text-neutral-950 my-0.5 block">
                  {card.value}
                </span>
                {card.subLabel && (
                  <p
                    className={`text-xs ${
                      card.status === "healthy"
                        ? "text-green-700"
                        : card.status === "danger"
                        ? "text-red-500"
                        : card.status === "warning"
                        ? "text-amber-500"
                        : "text-neutral-500"
                    }`}
                  >
                    {card.subLabel}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
