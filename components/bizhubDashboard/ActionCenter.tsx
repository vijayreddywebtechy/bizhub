import { ChevronRight } from "lucide-react";
import { Button } from "../ui/button";

interface ActionItem {
  id: string;
  timestamp: string;
  message: string;
  actionLabel?: string;
  actionHref?: string;
}

interface ActionCenterProps {
  items?: ActionItem[];
  maxVisible?: number;
}

const defaultItems: ActionItem[] = [
  {
    id: "1",
    timestamp: "Today at 14:19",
    message: "Please upload missing documents for complete access",
    actionLabel: "Upload",
    actionHref: "/dashboard/documents/upload",
  },
  {
    id: "2",
    timestamp: "Today at 14:19",
    message: "Please upload missing documents for complete access",
    actionLabel: "Upload",
    actionHref: "/dashboard/documents/upload",
  },
  {
    id: "3",
    timestamp: "Today at 14:19",
    message: "Please upload missing documents for complete access",
    actionLabel: "Make payment",
    actionHref: "/dashboard/transact/payment",
  },
  {
    id: "4",
    timestamp: "Today at 14:19",
    message: "Please upload missing documents for complete access",
    actionLabel: "Approval",
    actionHref: "/dashboard/approvals",
  },
  {
    id: "5",
    timestamp: "03/11/2024",
    message:
      "Your forward exchange USD contracts has a negative mark to market  of -530,196.90 ZAR as at 2023-03-01 (Tot",
  },
  {
    id: "6",
    timestamp: "03/11/2024",
    message: "Payment is successfully made to DHG corporation.",
  },
];

function ActionCenter({
  items = defaultItems,
  maxVisible = 6,
}: ActionCenterProps) {
  const visibleItems = items.slice(0, maxVisible);
  const hasMore = items.length >= maxVisible;
  const totalCount = items.length;

  return (
    <div id="tour-action-center" className="bg-white border border-neutral-200 rounded-xl p-4 sm:p-6 shadow">
      <h4 className="text-sm sm:text-base lg:text-lg font-medium text-neutral-900 mb-2 sm:mb-3">
        Action Center{" "}
        {totalCount > 0 && (
          <span className="inline-flex items-center justify-center min-w-4 h-4 p-1 rounded-full bg-red-600 text-xs text-white">
            {totalCount}
          </span>
        )}
      </h4>

      <div className="space-y-1">
        {visibleItems.length > 0 ? (
          visibleItems.map((item) => (
            <div key={item.id} className="py-2 sm:py-3">
              <span className="text-[10px] sm:text-xs text-neutral-800 font-medium">
                {item.timestamp}
              </span>
              <p className="text-xs sm:text-sm text-neutral-900 leading-snug mt-0.5 sm:mt-1">
                {item.message}
              </p>
              {item.actionLabel && (
                <Button variant="link" size="zero" className="mt-2">
                  {item.actionLabel} <ChevronRight className="!w-6 !h-6" />
                </Button>
              )}
            </div>
          ))
        ) : (
          <div className="py-6 text-center">
            <p className="text-sm text-neutral-900">No pending actions</p>
          </div>
        )}

        {hasMore && (
          <Button
            variant="link"
            size="zero"
            className="!mt-6 flex mx-auto justify-center"
          >
            View more
          </Button>
        )}
      </div>
    </div>
  );
}

export default ActionCenter;
