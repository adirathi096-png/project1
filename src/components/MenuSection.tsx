import { useEffect, useState } from 'react';
import { Plus, Leaf, Search } from 'lucide-react';
import {
  supabase,
  type MenuCategory,
  type MenuItem,
} from '../lib/supabase';

type MenuSectionProps = {
  onAddToCart: (item: {
    menu_item_id: string;
    item_name: string;
    item_price: number;
  }) => void;
};

export function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase
        .from('menu_categories')
        .select('*')
        .order('sort_order', { ascending: true }),
      supabase
        .from('menu_items')
        .select('*')
        .eq('is_available', true)
        .order('sort_order', { ascending: true }),
    ]).then(([catRes, itemRes]) => {
      if (catRes.data) {
        setCategories(catRes.data);
        if (catRes.data.length > 0) setActiveCategory(catRes.data[0].id);
      }
      if (itemRes.data) setItems(itemRes.data);
      setLoading(false);
    });
  }, []);

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      !activeCategory || item.category_id === activeCategory;
    const matchesSearch =
      !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <section id="menu" className="py-20 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-4">
            <div className="h-10 bg-white/5 rounded w-1/3 mx-auto" />
            <div className="h-12 bg-white/5 rounded-full max-w-md mx-auto" />
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-28 bg-white/5 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-20 bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-amber-400 text-xs font-medium tracking-[0.2em] uppercase">
            Our Menu
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Explore Our Dishes
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm">
            Every dish is made fresh with authentic North Indian spices and
            ingredients.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/[0.07] transition-all"
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-[0_0_20px_rgba(251,191,36,0.3)]'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu items */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg">No dishes found</p>
            <p className="text-sm mt-2">Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/30 hover:bg-white/[0.05] transition-all animate-[fadeIn_0.4s_ease-out_both]"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {/* Veg indicator */}
                <div className="flex-shrink-0 w-5 h-5 rounded border-2 border-green-500 flex items-center justify-center">
                  {item.is_veg && (
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  )}
                </div>

                {/* Item info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-base truncate">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  )}
                  <p className="text-amber-400 font-bold text-lg mt-1">
                    ₹{item.price}
                  </p>
                </div>

                {/* Add button */}
                <button
                  onClick={() =>
                    onAddToCart({
                      menu_item_id: item.id,
                      item_name: item.name,
                      item_price: item.price,
                    })
                  }
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 hover:bg-gradient-to-r hover:from-amber-400 hover:to-orange-500 hover:text-black hover:border-transparent transition-all hover:scale-110 active:scale-95"
                  aria-label={`Add ${item.name} to cart`}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Veg legend */}
        <div className="flex items-center justify-center gap-2 mt-10 text-gray-500 text-xs">
          <div className="w-4 h-4 rounded border-2 border-green-500 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-green-500" />
          </div>
          <span>100% Pure Vegetarian</span>
          <Leaf className="w-3.5 h-3.5 text-green-500" />
        </div>
      </div>
    </section>
  );
}
