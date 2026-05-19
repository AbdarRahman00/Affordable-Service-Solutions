'use client';

import React, { useState } from 'react';
import { testimonialsData } from 'src/data/testimonials';
import { 
  Star, 
  MessageSquare, 
  CheckCircle,
  Phone,
  Send
} from 'lucide-react';

export default function ReviewsPage() {
  const [reviewsList, setReviewsList] = useState(testimonialsData);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 5,
    reviewText: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Your name is required';
    if (!formData.location.trim()) newErrors.location = 'Your location is required';
    if (!formData.reviewText.trim()) newErrors.reviewText = 'Please write a brief description of your experience';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    // Append mock review to local state
    const newReview = {
      id: reviewsList.length + 1,
      name: formData.name,
      rating: formData.rating,
      reviewText: formData.reviewText,
      location: formData.location.includes(', KY') ? formData.location : `${formData.location}, KY`,
      date: 'Just Now'
    };

    setReviewsList([newReview, ...reviewsList]);
    setIsSuccess(true);
    setFormData({
      name: '',
      location: '',
      rating: 5,
      reviewText: '',
    });
    setErrors({});
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-16 text-center border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Customer Success Reviews</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Read real 5-star reviews from homeowners across Richmond, Berea, and Lexington who choose Affordable Service Solutions.
          </p>
        </div>
      </section>

      {/* 2. Reviews Content Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Listing Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl font-bold text-primary">What Our Customers Are Saying</h2>
              <p className="text-slate-500 text-sm pb-2">
                We are proud to maintain a 5-Star rating on Google. Here is what some of our recent customers have shared:
              </p>

              <div className="space-y-6">
                {reviewsList.map((review) => (
                  <div 
                    key={review.id}
                    className="bg-slate-50 border border-slate-100 rounded-2xl p-6 shadow-sm space-y-3 hover:shadow-md transition-all"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5 text-amber-400 font-bold text-sm">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="bg-slate-200 text-slate-600 text-[10px] font-extrabold py-0.5 px-2 rounded-full uppercase tracking-wider">
                        Verified
                      </span>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed italic">
                      &quot;{review.reviewText}&quot;
                    </p>

                    <div className="flex justify-between items-center text-xs font-semibold text-slate-500 pt-2 border-t border-slate-200/40">
                      <span>{review.name}</span>
                      <span>{review.location} • {review.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Review submission Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-md">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-primary flex items-center gap-1.5">
                    <MessageSquare className="h-5 w-5 text-secondary" />
                    Submit Your Feedback
                  </h3>
                  <p className="text-slate-500 text-xs mt-1">We appreciate your support! Tell us how we did.</p>
                </div>

                {isSuccess ? (
                  <div className="text-center py-8 space-y-4">
                    <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto animate-bounce" />
                    <h4 className="text-lg font-bold text-slate-900">Thank You!</h4>
                    <p className="text-slate-600 text-xs max-w-xs mx-auto leading-relaxed">
                      Your feedback has been successfully submitted and appended to our list below. We truly value your trust in our family company!
                    </p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="bg-secondary hover:bg-secondary-light text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all"
                    >
                      Write Another Review
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Robert M."
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className={`w-full p-3 rounded-xl border bg-slate-50 focus:outline-none focus:bg-white text-slate-900 ${
                          errors.name ? 'border-rose-400 focus:ring-1 focus:ring-rose-200' : 'border-slate-200 focus:border-secondary'
                        }`}
                      />
                      {errors.name && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.name}</p>}
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your City (Kentucky)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Richmond"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className={`w-full p-3 rounded-xl border bg-slate-50 focus:outline-none focus:bg-white text-slate-900 ${
                          errors.location ? 'border-rose-400 focus:ring-1 focus:ring-rose-200' : 'border-slate-200 focus:border-secondary'
                        }`}
                      />
                      {errors.location && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.location}</p>}
                    </div>

                    {/* Star Rating Select */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Star Rating</label>
                      <select 
                        value={formData.rating}
                        onChange={(e) => setFormData({...formData, rating: Number(e.target.value)})}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:bg-white text-slate-900"
                      >
                        <option value="5">★★★★★ (5 Stars)</option>
                        <option value="4">★★★★☆ (4 Stars)</option>
                        <option value="3">★★★☆☆ (3 Stars)</option>
                      </select>
                    </div>

                    {/* Text */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Review</label>
                      <textarea 
                        rows={4}
                        placeholder="Write a brief comment about our HVAC repair, installation, or maintenance..."
                        value={formData.reviewText}
                        onChange={(e) => setFormData({...formData, reviewText: e.target.value})}
                        className={`w-full p-3 rounded-xl border bg-slate-50 focus:outline-none focus:bg-white text-slate-900 resize-none ${
                          errors.reviewText ? 'border-rose-400 focus:ring-1 focus:ring-rose-200' : 'border-slate-200 focus:border-secondary'
                        }`}
                      />
                      {errors.reviewText && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.reviewText}</p>}
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5"
                    >
                      <Send className="h-4 w-4" />
                      Post Verified Review
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Bottom emergency callout */}
      <section className="bg-secondary text-white py-14 text-center border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold">Need Fast HVAC Repair?</h2>
          <p className="text-blue-100 text-sm md:text-base max-w-lg mx-auto">
            Available 24 hours a day, 365 days a year for emergency heating and cooling solutions.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <a 
              href="tel:8599727953"
              className="bg-accent hover:bg-accent-hover text-white font-extrabold py-3.5 px-6 rounded-xl transition-all flex items-center gap-2 text-sm shadow-md"
            >
              <Phone className="h-4 w-4 fill-white" />
              Call (859) 972-7953
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
