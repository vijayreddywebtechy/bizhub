"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MoreHorizontal,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Import local icons
import icnDashboard from '@/assets/images/icons/sidenav/icn_dashboard.png';
import icnAccountTile from '@/assets/images/icons/sidenav/icn_account_tile.png';
import icnTransfer from '@/assets/images/icons/sidenav/icn_transfer.png';
import icnDocGeneric from '@/assets/images/icons/sidenav/icn_doc_generic.png';
import icnCarousel from '@/assets/images/icons/sidenav/icn_carousel.png';
import icnShop from '@/assets/images/icons/sidenav/icn_shop.png';
import icnSelfService from '@/assets/images/icons/sidenav/icn_self_service.png';
import icnSettingsOutline from '@/assets/images/icons/sidenav/icn_settings_outline.png';
import icnStarSwoosh from '@/assets/images/icons/sidenav/icn_star_swoosh.png';
import icnClockPast from '@/assets/images/icons/sidenav/icn_clock_past.png';
import icnTelescope from '@/assets/images/icons/sidenav/icn_telescope.png';
import { ScrollArea } from '@/components/ui/scroll-area';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
}

const mainNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: icnDashboard.src, href: '/dashboard' },
  { id: 'my-business', label: 'My Business', icon: icnAccountTile.src, href: '/dashboard/my-business' },
  { id: 'transact', label: 'Transact', icon: icnTransfer.src, href: '/dashboard/transact' },
  { id: 'documents', label: 'Documents', icon: icnDocGeneric.src, href: '/dashboard/documents' },
  { id: 'business-rules', label: 'Business rules', icon: icnCarousel.src, href: '/dashboard/business-rules' },
  { id: 'digital-hub', label: 'Digital Hub', icon: icnShop.src, href: '/dashboard/digital-hub' },
  { id: 'service-hub', label: 'Service hub', icon: icnSelfService.src, href: '/dashboard/service-hub' },
  { id: 'trust-security', label: 'Trust and security', icon: icnSettingsOutline.src, href: '/dashboard/trust-security' },
  { id: 'smart-actions', label: 'Smart actions', icon: icnStarSwoosh.src, href: '/dashboard/smart-actions' },
  { id: 'audit-logs', label: 'Audit & logs', icon: icnClockPast.src, href: '/dashboard/audit-logs' },
];

const bottomNavItems: NavItem[] = [
  { id: 'beyond-banking', label: 'Beyond banking', icon: icnTelescope.src, href: '/dashboard/beyond-banking' },
  { id: 'customise', label: 'Customise appearance', icon: icnSettingsOutline.src, href: '/dashboard/customise' },
];

interface SideNavProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function SideNav({ isCollapsed = false, onToggleCollapse }: SideNavProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  const NavContent = () => (
    <>
      {/* Logo Section */}
      <div className="h-16 min-h-16 flex-shrink-0 flex items-center justify-center">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex flex-col text-primary-dark text-lg">
            <span className="font-bold">Biz</span>
            <span className="-mt-1">Hub</span>
          </div>
        </Link>
      </div>

      {/* Main Navigation */}
      <ScrollArea>
      <nav className="flex-1 py-2">
        <ul className="space-y-2 px-[5px]">
          {mainNavItems.map((item) => {
            const active = isActive(item.href);

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    relative flex flex-col items-center gap-1 px-2 py-2.5 text-[10px]
                    font-normal transition-all duration-200
                    ${
                      active
                        ? "text-neutral-900 bg-gradient-to-tr from-primary/10 to-primary/5"
                        : "text-neutral-900 hover:bg-gray-50 hover:text-neutral-950"
                    }
                  `}
                >
                  {/* Active Indicator */}
                  {active && (
                    <span className="absolute left-0 top-0 h-full w-[3px] bg-primary-medium rounded-sm" />
                  )}

                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={24}
                    height={24}
                    className={active ? "opacity-100" : "opacity-100"}
                  />

                  {!isCollapsed && (
                    <span className="text-center leading-tight">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>


        {/* More Options */}
        <div className="px-1 mt-2">
          <button className="flex flex-col items-center gap-1 px-2 py-2.5 text-[10px] font-normal text-gray-600 hover:bg-gray-50 hover:text-gray-900 w-full transition-all duration-200">
            <MoreHorizontal className="w-6 h-6 opacity-60" />
            {!isCollapsed && <span>More</span>}
          </button>
        </div>
      </nav>
      </ScrollArea>

      {/* Bottom Navigation */}
      <div className="border-t border-gray-100 py-4">
        <ul className="space-y-1 px-2">
          {bottomNavItems.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className={`
                  flex flex-col items-center gap-1 px-2 py-2.5 text-[10px] font-normal transition-all duration-200
                  ${isActive(item.href)
                    ? 'text-neutral-900'
                    : 'text-neutral-900 hover:bg-gray-50 hover:text-neutral-950'
                  }
                `}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Image 
                  src={item.icon} 
                  alt={item.label} 
                  width={24} 
                  height={24}
                  className={isActive(item.href) ? 'opacity-100' : 'opacity-60'}
                />
                {!isCollapsed && <span className="text-center leading-tight">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button - shown on mobile only */}
      <button
        onClick={() => setMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        <Menu className="w-6 h-6 text-gray-600" />
      </button>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`
          lg:hidden fixed top-0 left-0 h-full w-40 bg-white shadow-xl z-50 transform transition-transform duration-300
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
        <div className="flex flex-col h-full">
          <NavContent />
        </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside
        id="tour-sidenav-menu"
        className={`
          hidden lg:flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300
          ${isCollapsed ? 'w-20' : 'w-20'}
        `}
      >
        <NavContent />
        
        {/* Collapse Toggle Button */}
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:bg-gray-50"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-gray-500" />
            )}
          </button>
        )}
      </aside>
    </>
  );
}