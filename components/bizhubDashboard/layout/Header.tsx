"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Bell,
  HelpCircle,
  ChevronDown,
  Settings,
  LogOut,
  User,
  Building2,
  CircleUserRound,
  Lock,
} from "lucide-react";
import sbLogo from "@/assets/sb-logo-white.png";

interface HeaderProps {
  userName?: string;
  businessName?: string;
  userAvatar?: string;
}

export default function Header({
  userName = "John Doe",
  businessName = "Acme Corp",
  userAvatar,
}: HeaderProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="bg-primary-dark h-16 flex items-center justify-between px-4 lg:px-6">
      {/* Left Section - Logo */}
      <div className="flex items-center">
        <Link href="/dashboard">
          <Image
            src={sbLogo}
            alt="Standard Bank Logo"
            width={150}
            height={40}
            className="w-auto"
          />
        </Link>
      </div>

      {/* Right Section */}
      <div className="h-full flex items-center gap-2 lg:gap-3">
        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0062E1]/20 focus:border-[#0062E1] transition-all"
          />
        </div>
        {/* Mobile Search Button */}
        <button className="sm:hidden p-2 rounded-lg hover:bg-primary/10">
          <Search className="w-5 h-5 text-white" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-primary/10 transition-colors relative"
          >
            <Bell className="w-6 h-6 text-white" strokeWidth={1.5} />
            {/* Notification Badge */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                <div className="px-4 py-2 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                </div>
                <div className="py-4 px-4 text-center text-sm text-gray-500">
                  No new notifications
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Section */}
        <div id="tour-profile-section" className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-1 p-1.5 lg:p-2 rounded-lg hover:bg-primary/10 transition-colors"
          >
            {/* Avatar */}
            {/* <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-medium text-sm">
              {userAvatar ? (
                <Image 
                  src={userAvatar} 
                  alt={userName} 
                  width={32} 
                  height={32} 
                  className="rounded-full object-cover"
                />
              ) : (
                userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
                
              )}
            </div> */}

            {userAvatar ? (
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-medium text-sm">
                <Image
                  src={userAvatar}
                  alt={userName}
                  width={24}
                  height={24}
                  className="rounded-full object-cover"
                />
              </div>
            ) : (
              <CircleUserRound
                size={24}
                strokeWidth={1}
                className="text-white"
              />
            )}

            {/* User Info - Hidden on mobile */}
            <div className="hidden lg:flex flex-col items-start text-white">
              <span className="text-xs font-medium">{userName}</span>
              {/* <span className="text-xs text-gray-500">{businessName}</span> */}
            </div>

            <ChevronDown className="w-4 h-4 text-gray-400 hidden lg:block" />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                {/* Mobile - Show user info */}
                <div className="lg:hidden px-4 py-3 border-b border-gray-100">
                  <p className="font-medium text-gray-900">{userName}</p>
                  <p className="text-sm text-gray-500">{businessName}</p>
                </div>

                <Link
                  href="/dashboard/profile"
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowProfileMenu(false)}
                >
                  <User className="w-4 h-4" />
                  <span>My Profile</span>
                </Link>
                <Link
                  href="/dashboard/business-settings"
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowProfileMenu(false)}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Business Settings</span>
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowProfileMenu(false)}
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </Link>
                <div className="border-t border-gray-100 mt-2 pt-2">
                  <button
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
        {/* Sign out */}
        <button type="button" className="h-full flex items-center gap-1 text-xs font-medium text-white uppercase bg-primary hover:bg-primary/10 px-4 py-2.5 transition-colors">
            <Lock size={20} strokeWidth={1.5} />    
            Sign Out
        </button>
      </div>
    </header>
  );
}
