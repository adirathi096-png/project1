import { Flame, Leaf, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: Flame,
    title: 'Authentic Recipes',
    desc: 'Traditional North Indian recipes passed down through generations.',
  },
  {
    icon: Leaf,
    title: 'Pure Vegetarian',
    desc: '100% vegetarian kitchen with fresh, locally sourced ingredients.',
  },
  {
    icon: Clock,
    title: 'Fresh Daily',
    desc: 'Every dish prepared fresh to order, never pre-made or reheated.',
  },
  {
    icon: Award,
    title: 'Award Winning',
    desc: 'Recognised for serving the best paranthas in the city.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-amber-400 text-xs font-medium tracking-[0.2em] uppercase">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            A Taste of Tradition
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/30 transition-all hover:bg-white/[0.05] hover:-translate-y-1"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 flex items-center justify-center mb-4 group-hover:from-amber-400/30 group-hover:to-orange-500/30 transition-all">
                <feature.icon className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
