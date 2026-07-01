import { useEffect, useState } from 'react';
import { Plus, Clock, Star } from 'lucide-react';
import { supabase, type SpecialOffer } from '../lib/supabase';

type SpecialOfferSectionProps = {
  onAddToCart: (item: {
    special_offer_id: string;
    item_name: string;
    item_price: number;
  }) => void;
};

export function SpecialOfferSection({ onAddToCart }: SpecialOfferSectionProps) {
  const [offer, setOffer] = useState<SpecialOffer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('special_offers')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) console.error('Special offer fetch error:', error);
        setOffer(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section id="specials" className="py-20 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse h-80 rounded-3xl bg-white/5" />
        </div>
      </section>
    );
  }

  if (!offer) return null;

  return (
    <section id="specials" className="py-20 bg-[#0f0f0f] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-400 text-xs font-medium tracking-[0.2em] uppercase">
            Chef's Recommendation
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Today's Special
          </h2>
        </div>

        <div className="relative group rounded-3xl overflow-hidden bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] border border-amber-500/20 hover:border-amber-500/40 transition-all">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-64 md:h-auto overflow-hidden">
              <img
                src="https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt={offer.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/90 backdrop-blur-sm">
                <Clock className="w-3 h-3 text-white" />
                <span className="text-white text-[10px] font-bold tracking-wider uppercase">
                  {offer.label}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {offer.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {offer.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-amber-400">
                    ₹{offer.price}
                  </span>
                  <span className="text-gray-500 text-sm line-through">
                    ₹{Math.round(offer.price * 1.5)}
                  </span>
                </div>
                <button
                  onClick={() =>
                    onAddToCart({
                      special_offer_id: offer.id,
                      item_name: offer.title,
                      item_price: offer.price,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold text-sm hover:shadow-[0_0_25px_rgba(251,191,36,0.4)] transition-all hover:scale-105"
                >
                  <Plus className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
