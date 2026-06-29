import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Calendar, Clock, MapPin, CheckCircle, ArrowRight, UserCheck } from 'lucide-react'
import canvasConfetti from 'canvas-confetti'

export const Route = createFileRoute('/showroom')({
  component: ShowroomPage,
})

function ShowroomPage() {
  const chambers = [
    {
      id: 'copper',
      name: 'The Copper Crucible',
      description: 'A candlelit stone gallery dedicated to the display of hand-forged copper tubs and hammered brass basins. Explores metalwork patinas in flickering amber shadows.',
      image: '/images/noir_copper_soaking_tub.png',
      focus: 'Living finishes & forging textures',
    },
    {
      id: 'obsidian',
      name: 'The Obsidian Vitrine',
      description: 'An obsidian-walled chamber featuring solid volcanic resin slipper baths and Spanish Nero Marquina pedestal basins highlighted by targeted white spotlights.',
      image: '/images/obsidian_slipper_bath.png',
      focus: 'Honed stones & marble veining',
    },
    {
      id: 'nickel',
      name: 'The Luminous Atelier',
      description: 'A dark, oak-paneled sanctuary showing mirror-polished nickel bateau baths. Studies high-gloss reflections under tungsten warmth.',
      image: '/images/lumiere_nickel_bateau.png',
      focus: 'Mirror metals & roll-top curves',
    },
  ]

  const [activeChamber, setActiveChamber] = useState(chambers[0])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: 'mumbai',
    date: '',
    timeSlot: '11:00 - 12:30',
  })
  const [booked, setBooked] = useState(false)

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault()
    setBooked(true)

    // Explode golden celebratory confetti
    canvasConfetti({
      particleCount: 70,
      spread: 60,
      colors: ['#c6a052', '#eed49f', '#f5e0dc'],
      origin: { y: 0.7 }
    })
  }

  return (
    <div className="bg-background text-foreground font-sans py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
            Sanctuary Exhibition
          </span>
          <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
          <h1 className="font-display text-3xl sm:text-5xl font-light tracking-wider uppercase text-foreground">
            Gallery Showrooms
          </h1>
          <p className="mt-4 text-xs tracking-wider text-muted-foreground uppercase leading-relaxed font-light">
            Book a private, candlelit viewing of our collections at our flagship ateliers.
          </p>
        </div>

        {/* Dynamic content split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Immersive Chamber Walkthrough Visualizer */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pb-3">
              Explore Atelier Chambers
            </h3>
            
            {/* Active Chamber Showcase Card */}
            <div className="bg-card border border-border overflow-hidden shadow-elegant flex flex-col">
              <div className="relative aspect-[16/10] bg-obsidian border-b border-border overflow-hidden">
                <img
                  src={activeChamber.image}
                  alt={activeChamber.name}
                  className="w-full h-full object-cover object-center mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
              
              <div className="p-6 space-y-4">
                <h4 className="font-display text-2xl font-light text-foreground tracking-wide">
                  {activeChamber.name}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed font-light">
                  {activeChamber.description}
                </p>
                <div className="pt-3 border-t border-border/40 flex justify-between text-[0.62rem] tracking-[0.2em] uppercase font-mono font-medium">
                  <span className="text-muted-foreground">Chamber Study:</span>
                  <span className="text-brass">{activeChamber.focus}</span>
                </div>
              </div>
            </div>

            {/* Chamber selector tabs */}
            <div className="grid grid-cols-3 gap-3">
              {chambers.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveChamber(c)}
                  className={`py-3 px-2 text-[0.62rem] tracking-wider uppercase border transition-all duration-300 ${
                    activeChamber.id === c.id
                      ? 'border-brass text-brass bg-card font-semibold'
                      : 'border-border text-muted-foreground hover:text-foreground hover:bg-card/40'
                  }`}
                >
                  {c.name.split(' ').slice(1).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Calendar Booking Scheduler */}
          <div className="lg:col-span-6">
            {booked ? (
              /* Booking success card */
              <div className="bg-card border border-brass p-8 sm:p-12 text-center space-y-6 shadow-elegant animate-fade-in">
                <div className="mx-auto w-12 h-12 rounded-full border border-brass flex items-center justify-center text-brass">
                  <CheckCircle size={24} className="stroke-[1.5]" />
                </div>
                
                <h3 className="font-display text-2xl font-light tracking-wide text-foreground uppercase">
                  Reservation Confirmed
                </h3>
                
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide max-w-sm mx-auto">
                  Thank you, {formData.name}. Your private concierge viewing is confirmed. A gallery host has been assigned and will prepare the exhibition chambers for your arrival.
                </p>

                <div className="border-t border-b border-border/60 py-4 max-w-xs mx-auto space-y-3 font-sans text-xs tracking-wider text-left pl-6">
                  <div className="flex items-center gap-3">
                    <MapPin size={14} className="text-brass" />
                    <span className="uppercase font-semibold">Atelier {formData.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar size={14} className="text-brass" />
                    <span>{new Date(formData.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={14} className="text-brass" />
                    <span>{formData.timeSlot}</span>
                  </div>
                </div>

                <div className="pt-2 text-[0.62rem] tracking-[0.2em] uppercase text-brass font-mono">
                  CONFIRMATION CODE: MN-VIEW-{Math.floor(1000 + Math.random() * 9000)}
                </div>
              </div>
            ) : (
              /* Scheduler Form */
              <div className="bg-card border border-border p-8 shadow-elegant space-y-6">
                <h3 className="text-xs font-semibold tracking-[0.25em] uppercase text-brass border-b border-border pb-3">
                  Schedule Private Viewing
                </h3>

                <form onSubmit={handleBook} className="space-y-5 text-xs font-light font-sans tracking-wider">
                  {/* Location selection */}
                  <div className="space-y-2">
                    <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Select Atelier Gallery</label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 font-sans uppercase tracking-[0.1em]"
                    >
                      <option value="Colaba, Mumbai">Colaba Arts District, Mumbai</option>
                      <option value="Alipore, Kolkata">Alipore Gallery, Kolkata</option>
                      <option value="Lutyens, New Delhi">Lutyens Estate, New Delhi</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date selection */}
                    <div className="space-y-2">
                      <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Date</label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 font-sans"
                      />
                    </div>

                    {/* Time slot selection */}
                    <div className="space-y-2">
                      <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Time Slot</label>
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 font-sans"
                      >
                        <option value="11:00 - 12:30">Morning: 11:00 - 12:30</option>
                        <option value="14:00 - 15:30">Afternoon: 14:00 - 15:30</option>
                        <option value="16:30 - 18:00">Evening: 16:30 - 18:00</option>
                      </select>
                    </div>
                  </div>

                  {/* Personal Intake */}
                  <div className="space-y-2">
                    <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Phone</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Host note */}
                  <div className="flex gap-2.5 text-muted-foreground bg-obsidian border border-border/80 p-4 text-[0.65rem] leading-relaxed">
                    <UserCheck size={16} className="text-brass flex-shrink-0 mt-0.5" />
                    <p>
                      Showroom tours are conducted individually. Your designated concierge will contact you to verify project details and customize the exhibition lighting.
                    </p>
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-brass hover:bg-foreground hover:text-obsidian text-obsidian py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 shadow-glow flex items-center justify-center gap-2"
                    >
                      Reserve Gallery Slot
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  )
}
