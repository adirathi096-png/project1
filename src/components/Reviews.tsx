import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { supabase, type Review } from '../lib/supabase';

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(6)
      .then(({ data, error }) => {
        if (error) console.error('Reviews fetch error:', error);
        setReviews(data || []);
        setLoading(false);
      });
  }, []);

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : '4.9';

  return (
    <section id="reviews" className="py-20 bg-[#0f0f0f] relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-400 text-xs font-medium tracking-[0.2em] uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="text-white font-semibold">{avgRating}</span>
            <span className="text-gray-500 text-sm">
              ({reviews.length}+ reviews)
            </span>
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-48 rounded-2xl bg-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div
                key={review.id}
                className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/20 transition-all animate-[fadeIn_0.5s_ease-out_both]"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <Quote className="w-8 h-8 text-amber-500/20 mb-4" />
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-700'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  "{review.comment}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-black font-bold text-sm">
                    {review.customer_name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {review.customer_name}
                    </p>
                    <p className="text-gray-500 text-xs">Verified Customer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
