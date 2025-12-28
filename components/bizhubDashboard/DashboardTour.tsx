"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Joyride, { CallBackProps, STATUS, Step } from "react-joyride";
import paymentWeb from '@/assets/images/media/payment_web.png';

const tourSteps: Step[] = [
  {
    target: "#tour-dashboard",
    content: (
      <div>
        <h3 className="text-base font-bold text-neutral-900 mb-3">
          Introducing Bizhub
        </h3>
        <Image src={paymentWeb} alt="Introducing Bizhub" width={250} height={250} className="mx-auto" />
        <p className="text-base md:text-lg text-neutral-900 md:leading-tight mb-4 text-center">
          This new thing will make your life easier by XYZ
        </p>
        <p className="text-sm text-neutral-900 text-center">Extra information the user won’t read unless they’re interested. Will provide them with more context about the feature</p>
      </div>
    ),
    placement: "center",
    disableBeacon: true,
  },
  {
    target: "#tour-action-center",
    content: (
      <div>
        <h3 className="text-base font-bold text-neutral-900 mb-3">
          Action Center
        </h3>
        <p className="text-sm text-neutral-900">
          View all pending actions, updates, and tasks that need your attention.
        </p>
      </div>
    ),
    placement: "left",
  },
  {
    target: "#tour-profile-section",
    content: (
      <div>
        <h3 className="text-base font-bold text-neutral-900 mb-3">
          Profile & Settings
        </h3>
        <p className="text-sm text-neutral-900">
          Access your profile and account information.
        </p>
      </div>
    ),
    placement: "bottom-end",
  },
  {
    target: "#tour-sidenav-menu",
    content: (
      <div>
        <h3 className="text-base font-bold text-neutral-900 mb-3">
          Dashboard
        </h3>
        <p className="text-sm text-neutral-900">
          Overview of your applications, actions, and key updates.
        </p>
      </div>
    ),
    placement: "right",
    disableScrolling: true,
    spotlightPadding: 0,
  },
];

interface DashboardTourProps {
  run?: boolean;
  onComplete?: () => void;
}

export default function DashboardTour({ run = true, onComplete }: DashboardTourProps) {
  const [runTour, setRunTour] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Check if user has seen the tour before
    const hasSeenTour = localStorage.getItem("bizhub-dashboard-tour-completed");
    if (!hasSeenTour && run) {
      // Small delay to ensure DOM elements are ready
      const timer = setTimeout(() => {
        setRunTour(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [run]);

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      setRunTour(false);
      localStorage.setItem("bizhub-dashboard-tour-completed", "true");
      onComplete?.();
    }
  };

  // Reset tour (useful for testing or allowing users to replay)
  const resetTour = () => {
    localStorage.removeItem("bizhub-dashboard-tour-completed");
    setRunTour(true);
  };

  if (!isMounted) return null;

  return (
    <Joyride
      steps={tourSteps}
      run={runTour}
      continuous
      showProgress
      showSkipButton
      scrollToFirstStep
      disableOverlayClose
      callback={handleJoyrideCallback}
      locale={{
        back: "Back",
        close: "Close",
        last: "Finish",
        next: "Next",
        skip: "Skip Tour",
      }}
      styles={{
        options: {
          primaryColor: "#0062E1",
          zIndex: 10000,
          arrowColor: "#fff",
          backgroundColor: "#fff",
          overlayColor: "rgba(0, 0, 0, 0.85)",
          textColor: "#1A314D",
        },
        tooltip: {
          borderRadius: 12,
          padding: 20,
        },
        tooltipContainer: {
          textAlign: "left",
        },
        buttonNext: {
          backgroundColor: "#0062E1",
          borderRadius: 8,
          outline: "none",
          padding: "10px 20px",
          fontSize: 14,
          fontWeight: 400,
        },
        buttonBack: {
          color: "#0062E1",
          marginRight: 10,
          fontSize: 14,
        },
        buttonSkip: {
          color: "#6B7280",
          fontSize: 14,
        },
        spotlight: {
          borderRadius: 12,
        },
      }}
      floaterProps={{
        disableAnimation: true,
        hideArrow: false,
        offset: 10,
      }}
    />
  );
}

// Export a function to reset the tour
export const resetDashboardTour = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("bizhub-dashboard-tour-completed");
  }
};
