import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/contact-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...fields }),
    })
    setSubmitted(true)
    setLoading(false)
  }

  if (submitted)
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
        <p className="text-green-700">
          Thank you for reaching out. We'll get back to you shortly.
        </p>
      </div>
    )

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Your Name
        </label>
        <input
          type="text"
          name="name"
          value={fields.name}
          onChange={handleChange}
          required
          placeholder="John Smith"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e6f5c] focus:border-transparent transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Your Email
        </label>
        <input
          type="email"
          name="email"
          value={fields.email}
          onChange={handleChange}
          required
          placeholder="john@company.com"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e6f5c] focus:border-transparent transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Your Message
        </label>
        <textarea
          name="message"
          value={fields.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Tell us about your trade requirements..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e6f5c] focus:border-transparent transition resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#0b1f3a] hover:bg-[#1e3a5c] text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
      >
        {loading ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}

const slides = [
  {
    image: '/hero-agriculture.jpg',
    gradient: 'linear-gradient(135deg, #0b3d1e 0%, #1e6f5c 50%, #0b2e1a 100%)',
    accent: '#4caf74',
    title: 'East African Premium Agricultural Products',
    desc: 'Exporting fresh avocados, pineapples and agricultural products from Burundi and Tanzania to international markets.',
  },
  {
    image: '/hero-cocoa.jpg',
    gradient: 'linear-gradient(135deg, #3e1a00 0%, #7c3d0f 50%, #4a2000 100%)',
    accent: '#d4956a',
    title: 'Premium Cocoa Powder & Food Ingredients',
    desc: 'Cocoa powder produced from carefully selected cocoa beans sourced from Ivory Coast and Ghana, ensuring rich flavor, excellent color and consistent quality.',
  },
  {
    image: '/hero-milk.jpg',
    gradient: 'linear-gradient(135deg, #1e3a5c 0%, #4a6b8a 50%, #243f5e 100%)',
    accent: '#7eb8e0',
    title: 'Dairy Ingredients & Milk Powders',
    desc: 'Supplying Full Cream Milk Powder, Skimmed Milk Powder, Whey Powder and Demineralized Whey Powder for dairy, bakery, confectionery and food processing industries worldwide.',
  },
  {
    image: '/hero-construction.jpg',
    gradient: 'linear-gradient(135deg, #0b1f3a 0%, #1e3a6e 50%, #0d2244 100%)',
    accent: '#5b9bd5',
    title: 'Turkish Construction Materials',
    desc: 'Export of elevators, rebar steel (Fer à Béton), concrete products and modern building materials from Türkiye to Africa and worldwide.',
  },
  {
    image: '/hero-electrical.jpg',
    gradient: 'linear-gradient(135deg, #0b1f3a 0%, #1a1a4e 50%, #0d1a3a 100%)',
    accent: '#00c853',
    title: 'Electrical & Industrial Solutions',
    desc: 'Transformers, electrical panels, modern lighting systems, low voltage and medium voltage products for industrial and infrastructure projects.',
  },
]

function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative overflow-hidden" style={{ height: '90vh' }}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            background: slide.gradient,
            opacity: i === current ? 1 : 0,
          }}
        >
          {/* Photographic background (falls back to the gradient when absent) */}
          {slide.image && (
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          )}
          {/* Darkening overlay keeps the headline legible over any photo */}
          {slide.image && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(8,15,30,0.55), rgba(8,15,30,0.35), rgba(8,15,30,0.6))',
              }}
            />
          )}
          {/* Decorative pattern overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <div
              className="max-w-3xl text-center text-white rounded-2xl"
              style={{ background: 'rgba(0,0,0,0.42)', padding: '48px 40px' }}
            >
              <h1 className="text-3xl md:text-5xl font-black mb-5 leading-tight">
                {slide.title}
              </h1>
              <p className="text-base md:text-lg leading-relaxed mb-8 text-gray-200">
                {slide.desc}
              </p>
              <a
                href="#contact"
                className="inline-block font-bold px-8 py-4 rounded-xl transition-colors text-white text-lg"
                style={{ background: slide.accent }}
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Dot navigation */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="w-3 h-3 rounded-full transition-all cursor-pointer"
            style={{
              background: i === current ? '#00c853' : 'rgba(255,255,255,0.5)',
              transform: i === current ? 'scale(1.3)' : 'scale(1)',
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Wave transition to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-12 bg-white"
        style={{ clipPath: 'ellipse(55% 100% at 50% 100%)' }}
      />
    </section>
  )
}

const whyChooseItems = [
  {
    icon: '🌐',
    title: 'Global Trade Network',
    desc: 'Connecting Africa, Türkiye, Europe, Middle East and international markets.',
  },
  {
    icon: '🔒',
    title: 'Reliable Sourcing',
    desc: 'Direct access to trusted manufacturers and suppliers.',
  },
  {
    icon: '✅',
    title: 'Quality Assurance',
    desc: 'Carefully selected products meeting international standards.',
  },
  {
    icon: '💰',
    title: 'Competitive Pricing',
    desc: 'Cost-effective solutions for importers, distributors and wholesalers.',
  },
]

const products = [
  {
    icon: '🏗️',
    title: 'Construction Equipment & Materials',
    desc: 'Heavy machinery, building materials, and structural components for large-scale projects.',
  },
  {
    icon: '⚡',
    title: 'Electrical Panels, Transformers, LV & MV Products',
    desc: 'Low and medium voltage panels, transformers, switchgear, and control systems.',
  },
  {
    icon: '🔧',
    title: 'Automotive & Industrial Parts',
    desc: 'OEM and aftermarket components for automotive and heavy industrial applications.',
  },
  {
    icon: '🛋️',
    title: 'Mobility & Furniture Products',
    desc: 'Commercial and residential furniture alongside mobility and logistics equipment.',
  },
  {
    icon: '🛒',
    title: 'Food & Consumer Products',
    desc: 'Fast-moving consumer goods, packaged food, and retail-ready consumer items.',
  },
  {
    icon: '🍫',
    title: 'Confectionery & Bakery Machinery',
    desc: 'Industrial-grade production lines for confectionery, bakery, and food processing.',
  },
  {
    icon: '🧁',
    title: 'Food Ingredients',
    desc: 'Cocoa powder, milk & whey powders, chocolate, ice cream, bakery and cake ingredients sourced globally.',
  },
]

const services = [
  {
    icon: '🌍',
    title: 'International Import & Export',
    desc: 'End-to-end trade facilitation across continents, handling all customs and compliance requirements.',
  },
  {
    icon: '🔗',
    title: 'Supply Chain Management',
    desc: 'Streamlined logistics, warehousing, and delivery coordination for seamless operations.',
  },
  {
    icon: '🔍',
    title: 'Product Sourcing',
    desc: 'Access to a vast network of verified global suppliers to find the best products at competitive prices.',
  },
  {
    icon: '💼',
    title: 'Trade Consultancy',
    desc: 'Expert advisory on market entry, trade regulations, and international business strategy.',
  },
]

function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="bg-[#0b1f3a] sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Ramadhan Group Logo"
              className="h-11 w-auto rounded-lg bg-white p-1"
            />
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {['Home', 'About', 'Products', 'Services', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="bg-[#00c853] hover:bg-green-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Request a Quote
          </a>
        </div>
      </header>

      {/* Hero Slider */}
      <HeroSlider />

      {/* About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <div className="text-[#1e6f5c] font-semibold text-sm uppercase tracking-widest mb-3">
                Who We Are
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#0b1f3a] mb-6">
                About Ramadhan Group
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Ramadhan Group Import Export Co. Ltd is a global trading company
                specialising in sourcing, import and export of industrial,
                construction, electrical, automotive, food, and machinery
                products.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We connect global suppliers and buyers with reliable, efficient,
                and professional service — building lasting partnerships that
                drive mutual growth across international markets.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Product Categories', value: '7+' },
                { label: 'Countries Served', value: '20+' },
                { label: 'Years of Experience', value: '10+' },
                { label: 'Trusted Partners', value: '100+' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#0b1f3a] rounded-2xl p-6 text-white text-center"
                >
                  <div className="text-3xl font-black text-[#00c853] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#1e6f5c] font-semibold text-sm uppercase tracking-widest mb-3">
              Our Strengths
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-[#0b1f3a]">
              Why Choose Ramadhan Group?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-[#0b1f3a] text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#1e6f5c] font-semibold text-sm uppercase tracking-widest mb-3">
              What We Trade
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-[#0b1f3a]">
              Our Products
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div
                key={p.title}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className="font-bold text-[#0b1f3a] mb-2 text-lg">
                  {p.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-[#1e6f5c] font-semibold text-sm uppercase tracking-widest mb-3">
              How We Help
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-[#0b1f3a]">
              Our Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="flex gap-5 bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="text-3xl shrink-0">{s.icon}</div>
                <div>
                  <h3 className="font-bold text-[#0b1f3a] text-lg mb-1">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24"
        style={{
          background: 'linear-gradient(135deg, #0b1f3a 0%, #1e3a5c 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-green-400 font-semibold text-sm uppercase tracking-widest mb-3">
              Get In Touch
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              Contact Us
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Ready to explore trade opportunities? Reach out and our team will
              respond promptly.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white/10 rounded-2xl p-6 flex items-start gap-4">
                <span className="text-2xl">📞</span>
                <div>
                  <div className="text-gray-400 text-sm mb-1">WhatsApp</div>
                  <a
                    href="https://wa.me/905526991580"
                    className="text-white font-semibold hover:text-green-400 transition-colors"
                  >
                    +90 552 699 1580
                  </a>
                </div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 flex items-start gap-4">
                <span className="text-2xl">📧</span>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Email</div>
                  <a
                    href="mailto:info@ramadhangroup.com"
                    className="text-white font-semibold hover:text-green-400 transition-colors"
                  >
                    info@ramadhangroup.com
                  </a>
                </div>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 flex items-start gap-4">
                <span className="text-2xl">🌐</span>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Global Operations</div>
                  <div className="text-white font-semibold">
                    Worldwide Import &amp; Export
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060f1e] text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Ramadhan Group Logo"
              className="h-9 w-auto rounded-lg bg-white p-1"
            />
          </div>
          <p className="text-sm">
            © 2026 Ramadhan Group Import Export Co. Ltd. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
