import { MapPin, Navigation } from "lucide-react";

export function VenueMap() {
  return (
    <section id="venue" className="px-6 sm:px-10 lg:px-16 py-20 border-t border-[#D4AF37]/20 bg-[#060D1E]/70 relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
        
        {/* Left Column - Instructions */}
        <div className="lg:w-1/3 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-[#D4AF37]" />
            <span className="font-inter text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
              Conference Venue
            </span>
          </div>
          <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient mb-6 uppercase leading-tight tracking-wide">
            Venue &<br />Location
          </h2>
          <p className="font-inter text-[#94A3B8] mb-8 leading-relaxed text-sm sm:text-base">
            The conference is hosted at Krishna Public School, Raipur, featuring dedicated committee chambers, crisis simulation rooms, a central plenary auditorium, and delegate hospitality lounges.
          </p>
          <div className="space-y-3 font-inter text-xs sm:text-sm text-[#E2E8F0]">
            <div className="flex gap-4 items-center p-3.5 border border-[#D4AF37]/30 bg-[#071022]">
              <div className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full shadow-[0_0_8px_#D4AF37]" /> 
              <span>Central Auditorium (Opening & Closing Plenary)</span>
            </div>
            <div className="flex gap-4 items-center p-3.5 border border-[#D4AF37]/30 bg-[#071022]">
              <div className="w-2.5 h-2.5 bg-[#EABF43] rounded-full shadow-[0_0_8px_#EABF43]" /> 
              <span>Committee Block (NPA, GSC, UNGA, AIPPM, IPC)</span>
            </div>
            <div className="flex gap-4 items-center p-3.5 border border-[#D4AF37]/30 bg-[#071022]">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" /> 
              <span>Crisis Room (Strategic War Room)</span>
            </div>
          </div>
        </div>

        {/* Right Column - Map Interface */}
        <div className="lg:w-2/3 w-full flex flex-col gap-6">
          <div className="relative w-full aspect-video border border-[#D4AF37]/40 bg-[#071022] overflow-hidden group shadow-2xl">
            {/* Embedded Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5492330419266!2d81.57945697526272!3d21.24971848045511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd30fa011a6f%3A0x8e8eb4a8a68b75f8!2sKrishna%20Public%20School%2C%20Raipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              className="w-full h-full grayscale contrast-125 opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-[#040814]/20 pointer-events-none transition-opacity duration-700 group-hover:opacity-0" />
            <div className="absolute top-4 right-4 bg-[#040814]/90 border border-[#D4AF37]/50 px-4 py-1.5 font-inter text-[10px] tracking-widest uppercase text-[#D4AF37] shadow-xl flex items-center gap-2">
              <Navigation className="w-3 h-3" />
              Interactive Campus
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
