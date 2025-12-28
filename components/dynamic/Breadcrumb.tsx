import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  items: Array<{ label: string; href?: string }>; 
  className?: string;
};

const Breadcrumb = (props: Props) => {
  const { items, className } = props;
  return (
    <div className={cn("flex items-center gap-2 text-sm mb-6 flex-wrap", className)}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {item.href ? (
            <Link
              href={item.href}
              className="text-primary hover:text-primary-dark hover:underline underline-offset-4 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-secondary font-medium">{item.label}</span>
          )}
          {index < items.length - 1 && (
            <ChevronRight size={16} className="text-gray-400" />
          )}
        </div>
      ))}
    </div>
  );
};

export default Breadcrumb;
