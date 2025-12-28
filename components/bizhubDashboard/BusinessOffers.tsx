"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import noFuss1 from "@/assets/images/media/no-fuss1.png";
import noFuss2 from "@/assets/images/media/no-fuss2.png";

interface OfferCard {
  id: string;
  badge?: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
  variant: "blue" | "purple";
  image?: string;
}

interface BusinessOffersProps {
  offers?: OfferCard[];
}

const defaultOffers: OfferCard[] = [
  {
    id: "1",
    badge: "Recommended for you",
    title: "No forms, no fuss!",
    description: "Upgrade to ... account now and earn extra benefits",
    ctaLabel: "APPLY NOW",
    ctaHref: "/dashboard/offers/upgrade",
    variant: "blue",
  },
  {
    id: "2",
    badge: "Recommended for you",
    title: "No forms, no fuss!",
    description: "Upgrade to ... account now and earn extra benefits",
    ctaLabel: "APPLY NOW",
    ctaHref: "/dashboard/offers/upgrade",
    variant: "purple",
  },
];

export default function BusinessOffers({ offers = defaultOffers }: BusinessOffersProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <h2 className="text-base sm:text-lg md:text-xl font-medium text-neutral-900 mb-3 sm:mb-4">
        Business offers and opportunities
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className={`relative rounded-xl p-3.5 overflow-hidden min-h-[160px] ${
              offer.variant === "blue"
                ? "bg-primary-medium text-white"
                : "bg-[#EBEbEa] text-[#00008C]"
            }`}
          >
            {/* Badge */}
            {offer.badge && (
              <div className="inline-flex items-center gap-1.5 mb-4">
                <Star className="w-3 h-3" />
                <span className="text-xs">{offer.badge}</span>
              </div>
            )}

            {/* Content */}
            <div className="max-w-[65%] sm:max-w-[60%]">
              <h3 className="text-sm sm:text-base md:text-lg font-medium mb-1">
                {offer.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg font-normal mb-3 sm:mb-4">{offer.description}</p>
              <Button
                size="zero"
                variant="link"
                className={`ml-auto block ${
                  offer.variant === "blue"
                    ? "text-white hover:text-white/80"
                    : "text-primary"
                }`}
              >
                {offer.ctaLabel}
              </Button>
            </div>

            {/* Decorative Image/Shape */}
            <div>
                <Image
                  src={
                    offer.variant === "blue"
                      ? noFuss1
                      : noFuss2
                    }
                    alt="Decorative"
                    width={150}
                    height={150}
                    className="max-w-full absolute bottom-0 right-0 pointer-events-none select-none"
                  />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
