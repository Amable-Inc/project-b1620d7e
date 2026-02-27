'use client';

import { useState } from 'react';
import { Star, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RatingPage() {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    // Simulate saving rating
    setTimeout(() => {
      router.push('/activity');
    }, 500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
        {/* Driver Avatar */}
        <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-12 h-12 text-gray-600" />
        </div>

        <h2 className="text-2xl font-bold mb-2">How was your ride?</h2>
        <p className="text-gray-600 mb-6">Rate your experience with Michael</p>

        {/* Star Rating */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`w-12 h-12 ${
                  star <= (hoveredRating || rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Feedback Tags */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Add a compliment</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['Great conversation', 'Clean car', 'Safe driving', 'On time', 'Friendly'].map((tag) => (
              <button
                key={tag}
                className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Text */}
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Leave a comment (optional)"
          className="w-full p-3 border border-gray-200 rounded-lg mb-6 resize-none"
          rows={3}
        />

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit Rating
        </button>

        <button
          onClick={() => router.push('/activity')}
          className="w-full mt-3 text-gray-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
