'use client';

import { User as UserIcon, Home as HomeIcon, List, ChevronRight, Star, CreditCard, MapPin, Bell, Shield, HelpCircle, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function AccountPage() {
  const menuItems = [
    { icon: Star, label: 'Your rating', value: '4.9', href: '#' },
    { icon: CreditCard, label: 'Payment methods', href: '#' },
    { icon: MapPin, label: 'Saved places', href: '#' },
    { icon: Bell, label: 'Notifications', href: '#' },
    { icon: Shield, label: 'Privacy & safety', href: '#' },
    { icon: HelpCircle, label: 'Help', href: '#' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header with Profile */}
      <div className="bg-white p-6 border-b">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
            <UserIcon className="w-10 h-10 text-gray-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold">John Doe</h2>
            <p className="text-gray-600">john.doe@email.com</p>
            <p className="text-sm text-gray-500">+1 (555) 123-4567</p>
          </div>
        </div>
        <button className="w-full py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50">
          Edit Profile
        </button>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="bg-white mt-2">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="flex items-center justify-between p-4 border-b hover:bg-gray-50"
            >
              <div className="flex items-center gap-4">
                <item.icon className="w-5 h-5 text-gray-600" />
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {'value' in item && (
                  <span className="text-gray-600">{item.value}</span>
                )}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>

        {/* Promotions */}
        <div className="bg-white mt-2 p-4 border-b">
          <h3 className="font-semibold mb-2">Promotions</h3>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-4 text-white">
            <p className="font-semibold mb-1">Invite friends, get $10</p>
            <p className="text-sm opacity-90">Share your code: JOHN2024</p>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white mt-2 p-4">
          <button className="flex items-center gap-3 text-red-600 font-semibold">
            <LogOut className="w-5 h-5" />
            Sign out
          </button>
        </div>

        <div className="p-6 text-center text-sm text-gray-500">
          <p>Version 1.0.0</p>
          <p className="mt-2">© 2024 Uber Clone</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-6 py-3 fixed bottom-0 left-0 right-0">
        <div className="flex items-center justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 text-gray-400">
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link href="/activity" className="flex flex-col items-center gap-1 text-gray-400">
            <List className="w-6 h-6" />
            <span className="text-xs font-medium">Activity</span>
          </Link>
          <Link href="/account" className="flex flex-col items-center gap-1 text-black">
            <UserIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Account</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
