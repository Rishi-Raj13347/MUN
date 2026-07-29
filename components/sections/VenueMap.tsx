import { MapPin } from "lucide-react";

export function VenueMap() {
  return (
    <section id="venue" className="border-t border-dossier-grid bg-[#eef0f3]">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-dossier-grid">
        
        {/* Left Column - Instructions */}
        <div className="lg:col-span-4 p-6 sm:p-10 lg:p-16 bg-white flex flex-col justify-center">
          <div className="font-mono text-[10px] text-dossier-ink/50 uppercase tracking-widest mb-6 flex items-center gap-2">
            <MapPin className="w-3 h-3" />
            FILE REF: LOCATION
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-dossier-ink mb-6">
            Site <br/> Navigation.
          </h2>
          <p className="font-inter text-sm text-dossier-ink/70 mb-8 leading-relaxed">
            Krishna Public School features a sprawling campus. Use the interactive map to locate your committee rooms, the cafeteria, and the main auditorium.
          </p>
          
          <div className="space-y-0 border border-dossier-grid bg-dossier-base/50">
            <div className="flex gap-4 items-center p-4 border-b border-dossier-grid">
              <div className="font-mono text-[10px] text-dossier-wax border border-dossier-wax px-1">ZONE A</div>
              <div className="font-inter text-xs text-dossier-ink">Auditorium (Ceremonies)</div>
            </div>
            <div className="flex gap-4 items-center p-4 border-b border-dossier-grid">
              <div className="font-mono text-[10px] text-dossier-cobalt border border-dossier-cobalt px-1">ZONE B</div>
              <div className="font-inter text-xs text-dossier-ink">Block A (UNGA, UNSC)</div>
            </div>
            <div className="flex gap-4 items-center p-4">
              <div className="font-mono text-[10px] text-dossier-ink/50 border border-dossier-grid px-1">ZONE C</div>
              <div className="font-inter text-xs text-dossier-ink">Cafeteria (Meals)</div>
            </div>
          </div>
        </div>

        {/* Right Column - Map Interface */}
        <div className="lg:col-span-8 p-6 sm:p-10 lg:p-16 bg-white relative">
          
          {/* Map Container */}
          <div className="relative w-full aspect-square sm:aspect-video border border-dossier-grid bg-dossier-base overflow-hidden group">
            {/* Embedded Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5492330419266!2d81.57945697526272!3d21.24971848045511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd30fa011a6f%3A0x8e8eb4a8a68b75f8!2sKrishna%20Public%20School%2C%20Raipur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              className="w-full h-full grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Crosshairs overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-30 group-hover:opacity-0 transition-opacity">
              <div className="w-16 h-[1px] bg-dossier-ink"></div>
              <div className="h-16 w-[1px] bg-dossier-ink absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            </div>
            
            <div className="absolute top-4 right-4 bg-white px-3 py-1 border border-dossier-grid font-mono text-[9px] tracking-widest uppercase text-dossier-ink shadow-sm">
              SAT.LINK_ACTIVE
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
