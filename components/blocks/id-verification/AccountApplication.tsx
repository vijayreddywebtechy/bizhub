'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

interface AccountApplicationProps {
  onBack?: () => void;
  onNext?: () => void;
}

const BUSINESSES = [
  { id: 1, name: "OB4B", subtitle: "Additional Details", initials: "SB" },
  { id: 2, name: "Trade Suite", subtitle: "Additional Details", initials: "SB" },
  { id: 3, name: "Business Context 3", subtitle: "Additional Details", initials: "SB" },
  { id: 4, name: "Business Context 4", subtitle: "Additional Details", initials: "SB" },
];

function AccountApplication({ onBack, onNext }: AccountApplicationProps) {
  const [selected, setSelected] = useState<Record<number, boolean>>({});

  const toggle = (id: number) => {
    setSelected((s) => ({ ...s, [id]: !s[id] }));
  };

  return (
    <div className="py-8 md:py-16">
      <div className="bg-background rounded-xl border border-neutral-200 px-4 py-8 sm:px-6 md:py-16">
        <div className="max-w-[976px] mx-auto">
          <div className="mb-6">
            <span className="text-base sm:text-lg md:text-xl text-secondary font-medium">Account application</span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl text-secondary font-medium mt-2">Your Businesses</h1>
            <p className="text-sm sm:text-base text-neutral-700 mt-4 max-w-2xl">
              We have find the below registered business contexts. Please choose one to continue
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-6">
            {BUSINESSES.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between py-5 md:max-w-96"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="flex items-center justify-center rounded-full border-2 border-primary-dark w-12 md:w-[54px] h-12 md:h-[54px] text-primary-dark font-medium text-sm md:text-base">
                    {b.initials}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base md:text-lg font-medium text-secondary">{b.name}</div>
                    <div className="text-sm text-neutral-700">{b.subtitle}</div>
                  </div>
                </div>

                <div className="ml-4">
                  <Switch
                    checked={!!selected[b.id]}
                    onCheckedChange={(val) =>
                      setSelected((s) => ({ ...s, [b.id]: Boolean(val) }))
                    }
                    aria-label={`Select ${b.name}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <hr className="my-4 md:my-6 border-t border-neutral-200" />

          <div className="flex flex-col sm:flex-row gap-5 mt-10 md:mt-12">
            <Button variant="outline" className="md:min-w-60" onClick={onBack}>Back</Button>
            <Button className="md:min-w-60" onClick={onNext}>Continue without linking</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// using `Switch` component from UI

export default AccountApplication;