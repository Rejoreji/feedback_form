'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';

function CustomerFeedbackFormContent() {
  const searchParams = useSearchParams();
  const tableNumber = searchParams.get('table') || 'Takeaway';
  const billNumber = searchParams.get('bill') || 'N/A';

  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [comments, setComments] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const tagsList = ['Food Quality', 'Service Speed', 'Cleanliness', 'Hospitality', 'Portion Size'];

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber,
          billNumber,
          rating,
          selectedTags,
          comments,
          phone,
        }),
      });

      if (res.ok) setSubmitted(true);
    } catch (err) {
      alert('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#ffe97f] text-black p-6 sm:p-12 flex flex-col justify-between max-w-150 mx-auto border-x border-black">
        <div className="my-auto space-y-8 text-center">
          <span className="text-[10px] uppercase tracking-[0.3em] font-normal text-neutral-600 block">
            Submission Confirmed
          </span>
          <h1 className="text-3xl sm:text-4xl tracking-tight uppercase border-b border-black pb-6">
            Thank You
          </h1>
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed tracking-wide">
            Your notes have been recorded directly for our management team. We appreciate your time in helping us refine our hospitality.
          </p>
        </div>

        <footer className="border-t border-black pt-4 text-center text-[10px] uppercase tracking-[0.2em] text-neutral-600">
          Yumm Keralam
        </footer>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#F8C630] text-[#4E7931] p-6 sm:p-12 flex flex-col justify-between max-w-150 mx-auto border-x border-black tracking-wide overflow-hidden">
      
      {/* Large Banana Leaf Peeking In From Outside Left Edge */}
      <div className="absolute -left-12 top-4 w-40 h-40 pointer-events-none z-0 -rotate-1 opacity-90">
        <Image
          src="/banana-leaf.png"
          alt="Banana Leaf Accent"
          width={160}
          height={160}
          className="object-contain"
        />
      </div>
      <div className="absolute -right-20 top-4 w-40 h-40 pointer-events-none z-0 scale-x-[-1] opacity-90">
        <Image
          src="/banana-leaf2.png"
          alt="Banana Leaf Accent"
          width={160}
          height={160}
          className="object-contain"
        />
      </div>

      {/* Editorial Header with Logo */}
      <header className="relative z-10 border-b border-black pb-6 text-center">
        
        {/* Brand Logo */}
        <div className="flex justify-center mb-3">
          <Image
            src="/logo.webp"
            alt="Yumm Keralam Logo"
            width={90}
            height={90}
            className="object-contain"
            priority
          />
        </div>

        <span className="text-[10px] uppercase tracking-[0.3em] font-normal text-[#4E7931] block">
          Guest Evaluation
        </span>
        <h1 className="text-2xl sm:text-3xl tracking-tight uppercase mt-1">
          Your Dining Experience
        </h1>
        <div className="flex justify-center gap-4 text-[11px] text-[#4E7931] tracking-widest mt-2 uppercase">
          <span>Table #{tableNumber}</span>
          <span>•</span>
          <span>Bill #{billNumber}</span>
        </div>
      </header>

      {/* Main Interactive Form */}
      <form onSubmit={handleSubmit} className="relative z-10 my-auto py-8 space-y-8">
        
        {/* Rating Grid */}
        <div className="space-y-3">
          <label className="block text-[10px] uppercase tracking-[0.25em] font-medium text-[#3a5a40] text-center sm:text-left">
            Overall Rating (1 to 5)
          </label>
          <div className="grid grid-cols-5 border-t border-l border-black">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setRating(num)}
                className={`h-14 text-lg border-r border-b border-black transition-colors duration-150 ${
                  rating === num
                    ? 'bg-[#3a5a40] text-white'
                    : 'bg-white text-[#3a5a40] hover:bg-neutral-100'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tag Selector */}
        {rating > 0 && (
          <div className="space-y-3 pt-2">
            <label className="block text-[10px] uppercase tracking-[0.25em] font-medium text-[#3a5a40] text-center sm:text-left">
              Key Factors
            </label>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {tagsList.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`text-[10px] uppercase tracking-wider px-3 py-2 border transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#3a5a40] text-white border-black'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-black'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Written Notes */}
        <div className="space-y-2">
          <label className="block text-[10px] uppercase tracking-[0.25em] font-medium text-[#3a5a40] text-center sm:text-left">
            Additional Comments (Optional)
          </label>
          <textarea
            rows="3"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="w-full bg-white border border-black p-3 text-xs sm:text-sm text-[#3a5a40] placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black rounded-none"
            placeholder="Share specific observations regarding food or service..."
          />
        </div>

        {/* Phone Input */}
        <div className="space-y-2">
          <label className="block text-[10px] uppercase tracking-[0.25em] font-medium text-[#3a5a40] text-center sm:text-left">
            Contact Number (Optional)
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-white border border-black p-3 text-xs sm:text-sm text-[#3a5a40] placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black rounded-none"
            placeholder="Enter mobile number"
          />
        </div>

        {/* Submit Action */}
        <button
          type="submit"
          disabled={rating === 0 || isSubmitting}
          className="w-full bg-[#3a5a40] text-white font-normal uppercase text-xs tracking-[0.25em] py-4 border border-black hover:bg-neutral-800 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Recording...' : 'Submit Evaluation'}
        </button>
      </form>

      {/* Footer */}
      <footer className="relative z-10 border-t border-black pt-4 w-full text-center text-[10px] uppercase tracking-[0.2em] text-[#3a5a40]">
        Yumm Keralam
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#ffe97f] text-black p-8">Loading form...</div>}>
      <CustomerFeedbackFormContent />
    </Suspense>
  );
}