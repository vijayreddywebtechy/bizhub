import ActionCenter from "@/components/bizhubDashboard/ActionCenter";
import WelcomeSection from "@/components/bizhubDashboard/WelcomeSection";
import BusinessOffers from "@/components/bizhubDashboard/BusinessOffers";
import HistoryAndStatementTable from "@/components/blocks/HistoryAndStatementTable";
import BalanceCard from "@/components/cards/BalanceCard";
import { Button } from "@/components/ui/button";
import DashboardTour from "@/components/bizhubDashboard/DashboardTour";

export default function DashboardPage() {
  // Sample account data
  const accounts = [
    {
      id: "1",
      name: "Account name",
      number: "Account number",
      balance: 800000,
    },
    {
      id: "2",
      name: "Account name",
      number: "Account number",
      balance: 800000,
    },
    {
      id: "3",
      name: "Account name",
      number: "Account number",
      balance: 800000,
    },
    {
      id: "4",
      name: "Account name",
      number: "Account number",
      balance: 800000,
    },
    {
      id: "5",
      name: "Account name",
      number: "Account number",
      balance: 800000,
    },
  ];

  return (
    <>
      <DashboardTour />
    <div id="tour-dashboard">
      <div className="space-y-6 md:space-y-8 lg:space-y-11">
        {/* Welcome Section + Action Center */}
        <div className="flex flex-col lg:flex-row bg-gradient-to-tr from-primary-deep to-primary px-4 sm:px-6 xl:px-14 py-6 md:py-8 gap-y-4">
          <div className="flex-1 w-full lg:w-[65%] xl:w-[70%]">
            <WelcomeSection
              businessName="ABC plumbing (PTY) Ltd"
              lastLogin="Last login dd/mm/yyyy, hh:mm"
            />
          </div>
          <div className="w-full lg:w-[35%] xl:w-[30%] relative">
            <div className="lg:absolute lg:top-0 lg:right-0 z-10 w-full lg:w-[280px] xl:w-[308px]">
              <ActionCenter />
            </div>
          </div>
        </div>

        {/* Main Content Area */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="w-full lg:w-[65%] xl:w-[70%] space-y-6 md:space-y-8 lg:space-y-10">

          {/* Business Accounts Section */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <h2 className="text-base sm:text-lg md:text-xl font-medium text-neutral-900">
                Business Accounts
              </h2>
              <Button variant="link" size="zero" className="text-primary text-sm sm:text-base">
                MANAGE ACCOUNTS
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4">
              {accounts.map((account) => (
                <BalanceCard
                  key={account.id}
                  accountName={account.name}
                  accountNumber={account.number}
                  balance={account.balance}
                  primaryAction={{ label: "BUTTON" }}
                  secondaryAction={{ label: "BUTTON" }}
                />
              ))}
            </div>
          </div>

          {/* Business Offers Section */}
          <BusinessOffers />

          {/* Transaction History & Statements */}
          <div className="pb-6">
            <HistoryAndStatementTable />
          </div>
        </div>
      </div>
    </div>
    </div>
    </>
  );
}
