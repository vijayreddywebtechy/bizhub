import Image from "next/image";
import icnBranch from "@/assets/images/icons/icn_branch.png";
import { Button } from "../ui/button";

interface BalanceCardProps {
  accountName?: string;
  accountNumber?: string;
  balance?: number;
  balanceLabel?: string;
  primaryAction?: {
    label: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    onClick?: () => void;
  };
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  }).format(value).replace("ZAR", "R");
};

const BalanceCard = ({
  accountName = "Account name",
  accountNumber = "Account number",
  balance = 800000,
  balanceLabel = "Total Available Balance",
  primaryAction = { label: "BUTTON" },
  secondaryAction = { label: "BUTTON" },
}: BalanceCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow border border-neutral-100 p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="rounded-full bg-primary/10 w-10 h-10 flex items-center justify-center text-primary font-medium flex-shrink-0">
          <Image src={icnBranch} alt="Branch Icon" width={24} height={24} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-secondary truncate">{accountName}</div>
          <div className="text-xs text-neutral-500 truncate">{accountNumber}</div>
        </div>
      </div>
      <div>
        <div className="text-xs text-neutral-500">{balanceLabel}</div>
        <div className="text-lg sm:text-xl text-neutral-900 font-medium">
          {formatCurrency(balance)}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button 
          size="xs" 
          className="flex-1 text-xs"
          onClick={primaryAction.onClick}
        >
          {primaryAction.label}
        </Button>
        <Button 
          size="xs" 
          variant="outline" 
          className="flex-1 text-xs"
          onClick={secondaryAction.onClick}
        >
          {secondaryAction.label}
        </Button>
      </div>
    </div>
  );
};

export default BalanceCard;
