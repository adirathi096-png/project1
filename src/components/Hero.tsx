import { Star, ChevronRight } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Indian food spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#1a1a1a]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6 animate-[fadeIn_0.6s_ease-out]">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-amber-400 text-xs font-medium tracking-[0.15em] uppercase">
            Authentic North Indian Cuisine
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] mb-6 animate-[fadeIn_0.8s_ease-out]">
          Tyagan
          <span className="block bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
            Ki Rasoi
          </span>
        </h1>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-[fadeIn_1s_ease-out]">
          From rich shahi paneer to freshly stuffed paranthas — experience the
          soul of North India in every bite, crafted with tradition and love.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fadeIn_1.2s_ease-out]">
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all hover:scale-105"
          >
            Explore Menu
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#specials"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/5 border border-white/20 text-white font-semibold text-sm tracking-wide hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            Today's Special
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-16 max-w-2xl mx-auto animate-[fadeIn_1.4s_ease-out]">
          {[
            { value: '50+', label: 'Dishes' },
            { value: '4.9', label: 'Rating' },
            { value: '10K+', label: 'Happy Customers' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-amber-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-amber-400 animate-[bounce_1.5s_infinite]" />
        </div>
      </div>
    </section>
  );
}
