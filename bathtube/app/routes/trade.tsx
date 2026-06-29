import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Landmark, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react'
import canvasConfetti from 'canvas-confetti'

export const Route = createFileRoute('/trade')({
  component: TradePage,
})

function TradePage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    website: '',
    licenseNumber: '',
    email: '',
    projectScope: 'residential',
    details: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulated submission success
    setSubmitted(true)
    
    // Explode golden confetti
    canvasConfetti({
      particleCount: 80,
      spread: 70,
      colors: ['#c6a052', '#eed49f', '#f5e0dc', '#807355'],
      origin: { y: 0.6 }
    })
  }

  return (
    <div className="bg-background text-foreground font-sans py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[0.7rem] font-sans font-medium tracking-[0.35em] uppercase text-brass">
            Architect & Designer Program
          </span>
          <div className="h-[1px] w-12 bg-brass mx-auto mt-4 mb-6"></div>
          <h1 className="font-display text-3xl sm:text-5xl font-light tracking-wider uppercase text-foreground">
            Trade Portal
          </h1>
          <p className="mt-4 text-xs tracking-wider text-muted-foreground uppercase leading-relaxed font-light">
            Register your practice to unlock private commissions, custom specifications, and trade pricing.
          </p>
        </div>

        {submitted ? (
          /* Success State */
          <div className="bg-card border border-brass p-8 sm:p-12 text-center space-y-6 shadow-elegant animate-fade-in">
            <div className="mx-auto w-12 h-12 rounded-full border border-brass flex items-center justify-center text-brass">
              <CheckCircle2 size={24} className="stroke-[1.5]" />
            </div>
            <h2 className="font-display text-2xl font-light tracking-wide text-foreground uppercase">
              Application Under Review
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light tracking-wide max-w-md mx-auto">
              Thank you for applying, {formData.firstName}. A Maison Noir concierge manager will review your professional credentials and contact your studio within 24 hours to activate your portal.
            </p>
            <div className="pt-4 text-[0.62rem] tracking-[0.2em] uppercase text-brass font-mono">
              APPLICATION ID: MN-TRADE-{Math.floor(10000 + Math.random() * 90000)}
            </div>
          </div>
        ) : (
          /* Application Form */
          <div className="bg-card border border-border p-8 sm:p-10 shadow-elegant">
            <div className="flex items-center gap-3 border-b border-border/60 pb-6 mb-8">
              <Landmark size={20} className="text-brass" />
              <h3 className="font-sans text-[0.72rem] font-semibold tracking-[0.25em] uppercase text-brass">
                Studio Intake Details
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 text-xs font-light font-sans tracking-wider">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* First Name */}
                <div className="space-y-2">
                  <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Last Name */}
                <div className="space-y-2">
                  <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Company Name */}
                <div className="space-y-2">
                  <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Design Studio / Company *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Studio Website */}
                <div className="space-y-2">
                  <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Portfolio URL / Website *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://studio.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Business License / GSTIN */}
                <div className="space-y-2">
                  <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">COA License / GSTIN *</label>
                  <input
                    type="text"
                    required
                    placeholder="COA No. or GSTIN"
                    value={formData.licenseNumber}
                    onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35"
                  />
                </div>

                {/* Professional Email */}
                <div className="space-y-2">
                  <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>

              {/* Project Scope */}
              <div className="space-y-2">
                <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Primary Project Focus</label>
                <select
                  value={formData.projectScope}
                  onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                  className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 font-sans"
                >
                  <option value="residential">Luxury Residential Development</option>
                  <option value="hospitality">High-end Hospitality (Hotels/Spas)</option>
                  <option value="yachts">Superyacht / Marine Design</option>
                  <option value="commercial">Bespoke Commercial Showrooms</option>
                </select>
              </div>

              {/* Inquiry Details */}
              <div className="space-y-2">
                <label className="text-[0.62rem] tracking-[0.2em] uppercase text-muted-foreground block">Sanctuary Project Description / Notes</label>
                <textarea
                  rows={4}
                  placeholder="Share details of active projects where Maison Noir pieces are contemplated..."
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full bg-background border border-border focus:border-brass px-4 py-3 focus:outline-none transition-colors duration-300 placeholder:text-muted-foreground/35 resize-none"
                />
              </div>

              {/* Alert notice */}
              <div className="flex gap-3 text-muted-foreground bg-obsidian border border-border/80 p-4 text-[0.68rem] leading-relaxed">
                <ShieldAlert size={16} className="text-brass flex-shrink-0 mt-0.5" />
                <p>
                  Approval requires verification of architectural practice. Credentials are validated against the Council of Architecture register or relevant business registry. Private CAD/BIM downloads are granted post-activation.
                </p>
              </div>

              {/* Submit button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-brass hover:bg-foreground hover:text-obsidian text-obsidian py-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500 shadow-glow flex items-center justify-center gap-2"
                >
                  Submit Trade Application
                  <ArrowRight size={14} />
                </button>
              </div>

            </form>
          </div>
        )}
      </div>
    </div>
  )
}
