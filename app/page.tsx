'use client';

import { useState } from 'react';
import { MapPin, Clock, User as UserIcon, Home as HomeIcon, List } from 'lucide-react';
import Link from 'next/link';

type RideType = {
  id: string;
  name: string;
  description: string;
  price: number;
  eta: string;
  capacity: number;
};

const rideTypes: RideType[] = [
  { id: 'uberx', name: 'UberX', description: 'Affordable, everyday rides', price: 12.50, eta: '3 min', capacity: 4 },
  { id: 'comfort', name: 'Comfort', description: 'Newer cars with extra legroom', price: 15.75, eta: '5 min', capacity: 4 },
  { id: 'xl', name: 'UberXL', description: 'Affordable rides for groups up to 6', price: 18.20, eta: '4 min', capacity: 6 },
  { id: 'black', name: 'Black', description: 'Premium rides in luxury cars', price: 25.90, eta: '8 min', capacity: 4 },
];

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [selectedRide, setSelectedRide] = useState<string | null>(null);
  const [showRides, setShowRides] = useState(false);

  const handleSearch = () => {
    if (pickup && dropoff) {
      setShowRides(true);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Map Area */}
      <div className="relative h-1/2 bg-gradient-to-br from-blue-100 via-gray-100 to-green-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-black mx-auto mb-2" />
            <p className="text-gray-600">Map View</p>
          </div>
        </div>
        {/* Pickup and Dropoff Markers Simulation */}
        {pickup && (
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
        )}
        {dropoff && (
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
        )}
      </div>

      {/* Booking Panel */}
      <div className="flex-1 bg-white rounded-t-3xl shadow-2xl -mt-6 relative overflow-y-auto">
        <div className="p-6">
          {/* Location Inputs */}
          {!showRides ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-6">Where to?</h2>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <input
                    type="text"
                    placeholder="Pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-base"
                  />
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <input
                    type="text"
                    placeholder="Dropoff location"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-base"
                  />
                </div>
              </div>

              <button
                onClick={handleSearch}
                disabled={!pickup || !dropoff}
                className="w-full bg-black text-white py-4 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors"
              >
                Search Rides
              </button>

              {/* Quick Actions */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-gray-600 mb-3">Suggestions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-4 bg-gray-50 rounded-lg text-left hover:bg-gray-100">
                    <Clock className="w-5 h-5 mb-2" />
                    <p className="font-semibold text-sm">Schedule Ride</p>
                  </button>
                  <button className="p-4 bg-gray-50 rounded-lg text-left hover:bg-gray-100">
                    <MapPin className="w-5 h-5 mb-2" />
                    <p className="font-semibold text-sm">Saved Places</p>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Choose a ride</h2>
                <button
                  onClick={() => setShowRides(false)}
                  className="text-sm text-gray-600"
                >
                  Edit
                </button>
              </div>

              {/* Ride Options */}
              <div className="space-y-3">
                {rideTypes.map((ride) => (
                  <Link
                    key={ride.id}
                    href={`/confirm?ride=${ride.id}&pickup=${encodeURIComponent(pickup)}&dropoff=${encodeURIComponent(dropoff)}&price=${ride.price}`}
                    onClick={() => setSelectedRide(ride.id)}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all hover:border-black ${
                      selectedRide === ride.id ? 'border-black bg-gray-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <UserIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{ride.name}</h3>
                          <span className="text-xs text-gray-500">{ride.eta}</span>
                        </div>
                        <p className="text-sm text-gray-600">{ride.description}</p>
                        <p className="text-xs text-gray-500">{ride.capacity} seats</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${ride.price.toFixed(2)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 text-black">
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link href="/activity" className="flex flex-col items-center gap-1 text-gray-400">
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
