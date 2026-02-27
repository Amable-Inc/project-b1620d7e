'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { MapPin, User, Clock, CreditCard, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function ConfirmPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isBooking, setIsBooking] = useState(false);

  const ride = searchParams.get('ride');
  const pickup = searchParams.get('pickup');
  const dropoff = searchParams.get('dropoff');
  const price = searchParams.get('price');

  const handleConfirmBooking = () => {
    setIsBooking(true);
    setTimeout(() => {
      router.push('/tracking');
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 border-b">
        <div className="flex items-center gap-4">
          <Link href="/">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold">Confirm your ride</h1>
        </div>
      </div>

      {/* Map Area */}
      <div className="relative h-1/3 bg-gradient-to-br from-blue-100 via-gray-100 to-green-100">
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-1 h-full border-l-2 border-dashed border-gray-400 opacity-30"></div>
        </div>
      </div>

      {/* Details */}
      <div className="flex-1 bg-white p-6 overflow-y-auto">
        {/* Trip Details */}
        <div className="space-y-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">Pickup</p>
              <p className="font-semibold">{pickup}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">Dropoff</p>
              <p className="font-semibold">{dropoff}</p>
            </div>
          </div>
        </div>

        {/* Ride Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold capitalize">{ride}</h3>
                <p className="text-sm text-gray-600">Arriving in 3 min</p>
              </div>
            </div>
            <p className="font-bold text-xl">${price}</p>
          </div>
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Payment Method</h3>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <CreditCard className="w-5 h-5" />
            <div className="flex-1">
              <p className="font-medium">•••• 4242</p>
              <p className="text-sm text-gray-500">Visa</p>
            </div>
            <button className="text-sm text-blue-600">Change</button>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Price breakdown</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Base fare</span>
              <span>${(parseFloat(price || '0') * 0.4).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Distance</span>
              <span>${(parseFloat(price || '0') * 0.5).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Service fee</span>
              <span>${(parseFloat(price || '0') * 0.1).toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold">
              <span>Total</span>
              <span>${price}</span>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirmBooking}
          disabled={isBooking}
          className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:bg-gray-400"
        >
          {isBooking ? 'Booking...' : 'Confirm Ride'}
        </button>
      </div>
    </div>
  );
}
