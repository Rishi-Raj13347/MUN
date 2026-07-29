import { MapPin } from "lucide-react";

export function VenueMap() {
  return (
    <section id="venue" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10 bg-transparent">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Left Column - Instructions */}
        <div className="lg:w-1/3 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-5 h-5 text-slate-500 dark:text-white/60" />
            <span className="font-inter text-xs tracking-[0.2em] uppercase text-slate-500 dark:text-white/60">Campus Layout</span>
          </div>
          <h2 className="font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-6 uppercase leading-none">NAVI-<br/>GATION</h2>
          <p className="font-inter text-slate-500 dark:text-white/60 mb-8 leading-relaxed max-w-[65ch]">
            The Palais des Nations features a sprawling campus. Use the interactive map to locate your committee rooms, the cafeteria, and the main auditorium for opening/closing ceremonies.
          </p>
          <div className="space-y-4 font-inter text-sm text-slate-600 dark:text-white/70">
            <div className="flex gap-4 items-center p-3 border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5">
              <div className="w-3 h-3 bg-red-500 rounded-full" /> Auditorium (Ceremonies)
            </div>
            <div className="flex gap-4 items-center p-3 border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5">
              <div className="w-3 h-3 bg-blue-500 rounded-full" /> Block A (UNGA, UNSC)
            </div>
            <div className="flex gap-4 items-center p-3 border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5">
              <div className="w-3 h-3 bg-green-500 rounded-full" /> Cafeteria (Meals)
            </div>
          </div>
        </div>

        {/* Right Column - Map Interface */}
        <div className="lg:w-2/3 flex flex-col gap-6">
          <div className="relative w-full aspect-video border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5 overflow-hidden group">
            {/* Embedded Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5492330419266!2d81.57945697526272!3d21.24971848045511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd30fa011a6f%3A0x8e8eb4a8a68b75f8!2sKrishna%20Public%20School%2C%20Raipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              className="w-full h-full grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Glass Overlay to enforce Vanguard aesthetic until hover */}
            <div className="absolute inset-0 bg-slate-50/10 dark:bg-black/20 pointer-events-none transition-opacity duration-700 group-hover:opacity-0" />
            <div className="absolute top-4 right-4 bg-slate-50 dark:bg-black px-4 py-2 border border-slate-300 dark:border-white/20 font-inter text-[10px] tracking-widest uppercase text-slate-900 dark:text-white shadow-2xl">
              Satellite View
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
