'use client';

import { useState, useEffect } from 'react';
import { MapPin, Phone, MessageCircle, User, Star, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TrackingPage() {
  const router = useRouter();
  const [status, setStatus] = useState<'matching' | 'arriving' | 'arrived'>('matching');
  const [eta, setEta] = useState(3);

  useEffect(() => {
    // Simulate ride matching and arrival
    const timer1 = setTimeout(() => setStatus('arriving'), 2000);
    const timer2 = setTimeout(() => setStatus('arrived'), 5000);

    const etaInterval = setInterval(() => {
      setEta((prev) => Math.max(0, prev - 1));
    }, 60000); // Update every minute

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearInterval(etaInterval);
    };
  }, []);

  const handleCompleteRide = () => {
    router.push('/rating');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 border-b relative">
        <Link href="/" className="absolute top-4 right-4">
          <X className="w-6 h-6" />
        </Link>
        <div className="text-center">
          {status === 'matching' && <p className="font-semibold">Finding your driver...</p>}
          {status === 'arriving' && <p className="font-semibold">Driver is on the way</p>}
          {status === 'arrived' && <p className="font-semibold">Driver has arrived</p>}
        </div>
      </div>

      {/* Map Area */}
      <div className="relative flex-1 bg-gradient-to-br from-blue-100 via-gray-100 to-green-100">
        {/* Simulated car marker */}
        {status !== 'matching' && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center shadow-lg">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
          </div>
        )}
        
        {/* Pickup location marker */}
        <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>

        {/* ETA Badge */}
        {status === 'arriving' && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg">
            <p className="font-semibold text-sm">{eta} min away</p>
          </div>
        )}

        {status === 'arrived' && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg">
            <p className="font-semibold text-sm">Driver is here!</p>
          </div>
        )}
      </div>

      {/* Driver Info Panel */}
      {status !== 'matching' && (
        <div className="bg-white rounded-t-3xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-gray-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Michael Johnson</h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">4.95</span>
                  <span className="text-gray-500 text-sm">(342 trips)</span>
                </div>
                <p className="text-sm text-gray-600">Toyota Camry • ABC 123</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
                <Phone className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Trip Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-green-500" />
              <p className="text-sm font-medium">Pickup location</p>
            </div>
            <p className="text-sm text-gray-600 ml-7">123 Main Street, Downtown</p>
          </div>

          {status === 'arrived' && (
            <button
              onClick={handleCompleteRide}
              className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Start Trip
            </button>
          )}

          <button className="w-full mt-3 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
            Cancel Ride
          </button>
        </div>
      )}

      {status === 'matching' && (
        <div className="bg-white p-6 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-gray-200 border-t-black rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Matching you with a driver...</p>
        </div>
      )}
    </div>
  );
}
