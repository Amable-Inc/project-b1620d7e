'use client';

import { MapPin, Clock, User as UserIcon, Home as HomeIcon, List, ChevronRight } from 'lucide-react';
import Link from 'next/link';

type Ride = {
  id: string;
  date: string;
  time: string;
  pickup: string;
  dropoff: string;
  price: number;
  driver: string;
  type: string;
  status: 'completed' | 'cancelled';
};

const rides: Ride[] = [
  {
    id: '1',
    date: 'Today',
    time: '2:30 PM',
    pickup: '123 Main Street',
    dropoff: '456 Oak Avenue',
    price: 12.50,
    driver: 'Michael Johnson',
    type: 'UberX',
    status: 'completed',
  },
  {
    id: '2',
    date: 'Yesterday',
    time: '8:45 AM',
    pickup: '789 Pine Road',
    dropoff: '321 Elm Street',
    price: 18.20,
    driver: 'Sarah Williams',
    type: 'Comfort',
    status: 'completed',
  },
  {
    id: '3',
    date: 'Dec 20, 2024',
    time: '6:15 PM',
    pickup: '555 Market Street',
    dropoff: '999 Beach Boulevard',
    price: 25.90,
    driver: 'David Chen',
    type: 'Black',
    status: 'completed',
  },
  {
    id: '4',
    date: 'Dec 18, 2024',
    time: '3:20 PM',
    pickup: '111 Tech Park',
    dropoff: '222 Innovation Drive',
    price: 15.75,
    driver: 'Emma Davis',
    type: 'UberXL',
    status: 'cancelled',
  },
];

export default function ActivityPage() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-6 border-b">
        <h1 className="text-2xl font-bold">Your trips</h1>
      </div>

      {/* Rides List */}
      <div className="flex-1 overflow-y-auto pb-20">
        {rides.map((ride) => (
          <Link
            key={ride.id}
            href={`/activity/${ride.id}`}
            className="block bg-white border-b hover:bg-gray-50 transition-colors"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{ride.type}</h3>
                    <p className="text-sm text-gray-500">{ride.date} • {ride.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">${ride.price.toFixed(2)}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    ride.status === 'completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {ride.status}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700 flex-1">{ride.pickup}</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700 flex-1">{ride.dropoff}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600">Driver: {ride.driver}</p>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-6 py-3 fixed bottom-0 left-0 right-0">
        <div className="flex items-center justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 text-gray-400">
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link href="/activity" className="flex flex-col items-center gap-1 text-black">
            <List className="w-6 h-6" />
            <span className="text-xs font-medium">Activity</span>
          </Link>
          <Link href="/account" className="flex flex-col items-center gap-1 text-gray-400">
            <UserIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Account</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
