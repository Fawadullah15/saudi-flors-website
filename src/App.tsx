import { useState, useEffect, useRef } from 'react'

import imgResinBound from '@/imports/image-2.png'
import imgExposedTexture from '@/imports/image-3.png'
import imgTerrazzo from '@/imports/image-4.png'
import imgTerrazzo2 from '@/imports/image-5.png'
import imgTerrazzo3 from '@/imports/image-6.png'
import imgExposedAggregate from '@/imports/image-7.png'
import imgMicrocement from '@/imports/image-9.png'

const U = {
  laserScreed:
    'https://images.unsplash.com/photo-1772300164438-f73307d3b645?w=900&h=1100&fit=crop&auto=format',
  polishedConcrete:
    'https://images.unsplash.com/photo-1772300704502-410f0fbd43bb?w=900&h=1100&fit=crop&auto=format',
  brushedConcrete:
    'https://images.unsplash.com/photo-1536566482680-fca31930a0bd?w=900&h=1100&fit=crop&auto=format',
  epoxy:
    'https://images.unsplash.com/photo-1771531072574-af6ed6b954c0?w=900&h=1100&fit=crop&auto=format',
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.07, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ─── Logo ─────────────────────────────────────────────── */

function LogoMark({ size = 44, color = '#c8962b' }: { size?: number; color?: string }) {
  const h = size
  const w = size * 0.886
  const cx = w / 2
  const cy = h / 2
  const r = h / 2 - 2

  const pt = (angleDeg: number, radius: number) => {
    const a = ((angleDeg - 90) * Math.PI) / 180
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)] as [number, number]
  }

  const outer = [0, 60, 120, 180, 240, 300].map((a) => pt(a, r))
  const mid = [0, 60, 120, 180, 240, 300].map((a) => pt(a, r * 0.55))
  const inner = [30, 90, 150, 210, 270, 330].map((a) => pt(a, r * 0.26))

  const poly = (pts: [number, number][]) => pts.map((p) => p.join(',')).join(' ')

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polygon points={poly(outer)} stroke={color} strokeWidth="1.4" />
      <polygon points={poly(mid)} stroke={color} strokeWidth="0.75" />
      <polygon points={poly(inner)} stroke={color} strokeWidth="0.55" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={i}
          x1={outer[i][0]}
          y1={outer[i][1]}
          x2={mid[i][0]}
          y2={mid[i][1]}
          stroke={color}
          strokeWidth="0.55"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={`m${i}`}
          x1={mid[i][0]}
          y1={mid[i][1]}
          x2={inner[i][0]}
          y2={inner[i][1]}
          stroke={color}
          strokeWidth="0.45"
        />
      ))}
    </svg>
  )
}

function Logo({ light = false }: { light?: boolean }) {
  const c = light ? '#f4f0e8' : '#1a1815'
  const gold = light ? '#d4a83a' : '#c8962b'
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark size={38} color={gold} />
      <div className="flex flex-col leading-none gap-0.5">
        <span
          className="text-[10px] font-semibold tracking-[0.28em] uppercase"
          style={{ color: c, fontFamily: 'Manrope, sans-serif' }}
        >
          Saudi
        </span>
        <span
          className="text-[10px] font-semibold tracking-[0.28em] uppercase"
          style={{ color: c, fontFamily: 'Manrope, sans-serif' }}
        >
          Floors
        </span>
      </div>
    </div>
  )
}

/* ─── Custom Cursor ─────────────────────────────────────── */

function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`
        dotRef.current.style.top = `${my}px`
      }
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest('a, button, input, textarea, select')
      dotRef.current?.classList.toggle('is-hover', !!el)
      ringRef.current?.classList.toggle('is-hover', !!el)
    }

    const tick = () => {
      rx += (mx - rx) * 0.13
      ry += (my - ry) * 0.13
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`
        ringRef.current.style.top = `${ry}px`
      }
      raf = requestAnimationFrame(tick)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    raf = requestAnimationFrame(tick)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden lg:block" />
      <div ref={ringRef} className="cursor-ring hidden lg:block" />
    </>
  )
}

/* ─── Navbar ────────────────────────────────────────────── */

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Finishes', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: (v: boolean) => void
}) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 72)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  const lineColor = open ? 'bg-linen' : scrolled ? 'bg-charcoal' : 'bg-linen'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-linen/95 backdrop-blur-md border-b border-charcoal/8'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
          <a href="#home">
            <Logo light={!scrolled || open} />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`nav-link text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${
                  scrolled ? 'text-charcoal' : 'text-linen'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={`hidden lg:inline-flex items-center px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase border transition-all duration-300 ${
                scrolled
                  ? 'border-charcoal text-charcoal hover:bg-charcoal hover:text-linen'
                  : 'border-linen text-linen hover:bg-linen hover:text-charcoal'
              }`}
            >
              Request a Quote
            </a>

            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="lg:hidden flex flex-col gap-[5px] p-2"
            >
              <span
                className={`block w-6 h-px ${lineColor} transition-all duration-300 ${open ? 'rotate-45 translate-y-[6px]' : ''}`}
              />
              <span
                className={`block w-6 h-px ${lineColor} transition-all duration-300 ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-6 h-px ${lineColor} transition-all duration-300 ${open ? '-rotate-45 -translate-y-[6px]' : ''}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-dark flex flex-col transition-all duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="pt-24 px-8 flex flex-col">
          {NAV.map(({ label, href }, i) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="text-linen font-display font-light border-b border-linen/10 py-5 text-4xl md:text-5xl"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'none' : 'translateY(16px)',
                transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`,
              }}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 self-start border border-linen/30 text-linen text-[10px] tracking-[0.22em] uppercase px-6 py-3"
            style={{
              opacity: open ? 1 : 0,
              transition: `opacity 0.5s ease 0.5s`,
            }}
          >
            Request a Quote
          </a>
        </div>
      </div>
    </>
  )
}

/* ─── Hero ──────────────────────────────────────────────── */

function HeroSection() {
  const [sy, setSy] = useState(0)

  useEffect(() => {
    const h = () => setSy(window.scrollY)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <section id="home" className="relative h-screen min-h-[640px] overflow-hidden flex items-center">
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${sy * 0.32}px) scale(1.12)`, willChange: 'transform' }}
      >
        <img
          src={imgMicrocement}
          alt="Premium polished concrete flooring in a luxury residence"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/72" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        <div className="max-w-3xl">
          <p
            className="text-[10px] text-sand tracking-[0.38em] uppercase mb-6"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.2s both' }}
          >
            Specialist Flooring Systems
          </p>
          <h1
            className="font-display text-[clamp(3.5rem,10vw,7rem)] text-linen leading-[0.88] tracking-tight font-light mb-8"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.4s both' }}
          >
            SURFACES
            <br />
            <em className="not-italic text-sand">BUILT TO</em>
            <br />
            MAKE AN
            <br />
            IMPRESSION.
          </h1>
          <p
            className="text-linen/70 text-base md:text-lg font-light leading-relaxed max-w-[480px] mb-10"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.65s both' }}
          >
            Premium flooring systems engineered for contemporary residential,
            commercial and architectural spaces.
          </p>
          <div
            className="flex flex-wrap gap-4"
            style={{ animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.85s both' }}
          >
            <a
              href="#services"
              className="cta-btn inline-flex items-center gap-2 bg-linen text-charcoal px-7 py-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-sand transition-colors duration-300"
            >
              EXPLORE FINISHES
            </a>
            <a
              href="#contact"
              className="cta-btn inline-flex items-center gap-2 border border-linen text-linen px-7 py-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-linen/10 transition-colors duration-300"
            >
              REQUEST A QUOTE
            </a>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 1.3s both' }}
      >
        <span className="text-[8px] text-linen/40 tracking-[0.35em] uppercase">
          Scroll to Explore
        </span>
        <div
          className="w-px h-14 bg-gradient-to-b from-linen/50 to-transparent"
          style={{ animation: 'scrollDrop 2.2s ease-in-out infinite' }}
        />
      </div>
    </section>
  )
}

/* ─── Intro ─────────────────────────────────────────────── */

function IntroSection() {
  return (
    <section className="bg-linen py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-end">
          <div>
            <p className="reveal text-[9px] text-stone tracking-[0.32em] uppercase mb-6">
              01 / Our Approach
            </p>
            <h2 className="reveal delay-100 font-display text-[clamp(2.6rem,6vw,5rem)] text-charcoal leading-[0.92] tracking-tight font-light">
              ENGINEERED
              <br />
              FOR PERFORMANCE.
              <br />
              <em className="not-italic text-stone">DESIGNED</em>
              <br />
              FOR SPACE.
            </h2>
          </div>
          <div className="flex flex-col gap-7">
            <p className="reveal delay-200 text-stone text-base leading-relaxed">
              We provide specialist flooring solutions that combine durability, precision
              installation and refined aesthetics. Every surface we create is the result of careful
              material selection, thorough substrate preparation and meticulous execution.
            </p>
            <p className="reveal delay-300 text-stone text-base leading-relaxed">
              From intimate residential spaces to large-scale commercial environments, we bring the
              same uncompromising standard to every project.
            </p>
            <div className="reveal delay-400">
              <a
                href="#services"
                className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-charcoal border-b border-charcoal pb-0.5 hover:text-stone hover:border-stone transition-colors"
              >
                Explore Our Systems <span className="text-sm">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Services ──────────────────────────────────────────── */

const SERVICES = [
  {
    num: '01',
    title: 'RESIN BOUND',
    sub: 'Natural aggregate surfaces',
    desc: 'A decorative aggregate surface system combining natural stone with a resin binder to create a durable, permeable and visually distinctive finish.',
    image: imgResinBound as string,
  },
  {
    num: '02',
    title: 'TERRAZZO',
    sub: 'Architectural aggregate finish',
    desc: 'A refined architectural surface combining aggregates within a cementitious or resin matrix, finished to reveal a distinctive patterned surface.',
    image: imgTerrazzo as string,
  },
  {
    num: '03',
    title: 'LASER SCREED',
    sub: 'Precision floor placement',
    desc: 'Precision concrete placement technology designed to achieve highly accurate levels, flatness and consistency across large floor areas.',
    image: U.laserScreed,
  },
  {
    num: '04',
    title: 'EXPOSED AGGREGATE',
    sub: 'Textured stone finishes',
    desc: 'A textured concrete finish where selected aggregates are intentionally exposed to create a durable, natural and visually rich surface.',
    image: imgExposedAggregate as string,
  },
  {
    num: '05',
    title: 'POLISHED CONCRETE',
    sub: 'Industrial luxury surfaces',
    desc: 'A refined concrete surface mechanically polished to create a smooth, durable and contemporary finish for high-end commercial and residential spaces.',
    image: U.polishedConcrete,
  },
  {
    num: '06',
    title: 'BRUSHED CONCRETE',
    sub: 'Textured exterior finish',
    desc: 'A practical textured concrete finish created through controlled brushing techniques, providing additional surface texture and a distinctive appearance.',
    image: U.brushedConcrete,
  },
  {
    num: '07',
    title: 'ARTIFICIAL EPOXY',
    sub: 'High-performance resin flooring',
    desc: 'A high-performance resin flooring solution providing a seamless, durable and easy-to-maintain surface with extensive design possibilities.',
    image: U.epoxy,
  },
  {
    num: '08',
    title: 'MICROCEMENT & TOPCRETE',
    sub: 'Seamless architectural finishes',
    desc: 'Contemporary cement-based finishes designed to create seamless architectural surfaces with a sophisticated raw-material aesthetic.',
    image: imgMicrocement as string,
  },
]

function ServicesSection() {
  const isWide = (i: number) => i === 0 || i === 7

  return (
    <section id="services" className="bg-warm py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="reveal text-[9px] text-stone tracking-[0.32em] uppercase mb-4">
              02 / What We Do
            </p>
            <h2 className="reveal delay-100 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] text-charcoal font-light leading-tight">
              FLOORING SYSTEMS
            </h2>
          </div>
          <p className="reveal delay-200 text-stone text-sm tracking-wide max-w-xs leading-relaxed">
            Explore our specialist finishes — each engineered for performance, selected for design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              className={`service-card reveal delay-${Math.min((i % 4) + 1, 4)}00 ${isWide(i) ? 'md:col-span-2' : ''}`}
            >
              <div
                className={`relative w-full ${
                  isWide(i) ? 'aspect-[21/8]' : 'aspect-[4/3] md:aspect-[3/4]'
                }`}
              >
                <img
                  src={s.image}
                  alt={`${s.title} flooring`}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className="s-img absolute inset-0 w-full h-full object-cover"
                />
                <div className="s-overlay absolute inset-0" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-linen">
                  <div className="flex items-end justify-between gap-4">
                    <div className="flex-1">
                      <span className="text-[9px] tracking-[0.32em] text-sand uppercase">
                        {s.num}
                      </span>
                      <h3 className="font-display text-xl md:text-2xl font-light mt-0.5 mb-0.5">
                        {s.title}
                      </h3>
                      <p className="text-linen/55 text-[10px] tracking-widest uppercase">{s.sub}</p>
                      <p className="s-desc text-linen/80 text-sm leading-relaxed mt-3">{s.desc}</p>
                      <div className="s-explore flex items-center gap-2 mt-4">
                        <span className="text-[9px] tracking-[0.28em] uppercase text-sand">
                          Explore
                        </span>
                        <span className="s-arrow text-sand">↗</span>
                      </div>
                    </div>
                    <span className="s-arrow text-sand text-lg mb-0.5 flex-shrink-0">↗</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Texture Gallery ───────────────────────────────────── */

function TextureGallery() {
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)

  const onDown = (e: React.MouseEvent) => {
    dragging.current = true
    startX.current = e.pageX - (ref.current?.offsetLeft ?? 0)
    scrollLeft.current = ref.current?.scrollLeft ?? 0
  }
  const onMove = (e: React.MouseEvent) => {
    if (!dragging.current || !ref.current) return
    e.preventDefault()
    const x = e.pageX - (ref.current.offsetLeft ?? 0)
    ref.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.6
  }
  const onUp = () => {
    dragging.current = false
  }

  const textures = [
    { src: imgTerrazzo as string, alt: 'Terrazzo aggregate surface' },
    { src: imgTerrazzo2 as string, alt: 'Polished terrazzo floor in corridor' },
    { src: imgTerrazzo3 as string, alt: 'Shiny terrazzo surface close-up' },
    { src: imgResinBound as string, alt: 'Resin bound aggregate installation' },
    { src: imgExposedTexture as string, alt: 'Exposed aggregate tile texture' },
    { src: imgMicrocement as string, alt: 'Polished microcement interior surface' },
    { src: imgExposedAggregate as string, alt: 'Exposed aggregate driveway finish' },
  ]

  return (
    <section className="bg-dark py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-12">
        <p className="reveal text-[9px] text-sand tracking-[0.32em] uppercase mb-5">
          03 / Material Experience
        </p>
        <h2 className="reveal delay-100 font-display text-[clamp(2.4rem,6vw,5.5rem)] text-linen font-light leading-[0.92]">
          SEE THE SURFACE.
          <br />
          <em className="not-italic text-stone">FEEL THE MATERIAL.</em>
        </h2>
      </div>

      <div
        ref={ref}
        className="gallery-scroll flex gap-3 px-6 md:px-12"
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
      >
        {textures.map((t, i) => (
          <div key={i} className="flex-shrink-0 w-[260px] md:w-[340px] h-[320px] md:h-[420px] overflow-hidden">
            <img
              src={t.src}
              alt={t.alt}
              loading="lazy"
              draggable={false}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-5">
        <p className="text-stone/50 text-[9px] tracking-[0.22em] uppercase">← Drag to explore →</p>
      </div>
    </section>
  )
}

/* ─── Projects ──────────────────────────────────────────── */

const PROJECTS = [
  {
    title: 'PRIVATE RESIDENCE',
    type: 'Microcement & Topcrete',
    location: 'Mardan, Pakistan',
    year: '2026',
    image: imgMicrocement as string,
    wide: true,
  },
  {
    title: 'COMMERCIAL INTERIOR',
    type: 'Terrazzo',
    location: 'Lahore, Pakistan',
    year: '2025',
    image: imgTerrazzo as string,
    wide: false,
  },
  {
    title: 'PRIVATE DRIVEWAY',
    type: 'Exposed Aggregate',
    location: 'Karachi, Pakistan',
    year: '2026',
    image: imgExposedAggregate as string,
    wide: false,
  },
  {
    title: 'GARDEN COURTYARD',
    type: 'Resin Bound',
    location: 'Islamabad, Pakistan',
    year: '2025',
    image: imgResinBound as string,
    wide: true,
  },
]

function ProjectsSection() {
  return (
    <section id="projects" className="bg-linen py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-14">
          <p className="reveal text-[9px] text-stone tracking-[0.32em] uppercase mb-4">
            04 / Portfolio
          </p>
          <h2 className="reveal delay-100 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] text-charcoal font-light">
            SELECTED PROJECTS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              className={`project-card reveal delay-${Math.min(i + 1, 4)}00 ${p.wide ? 'md:col-span-2' : ''}`}
            >
              <div
                className={`relative overflow-hidden ${
                  p.wide ? 'aspect-[21/9]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={p.image}
                  alt={`${p.title} — ${p.type}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="p-info absolute inset-0 flex flex-col justify-end px-7 py-6">
                  <span className="text-[8px] tracking-[0.32em] text-sand uppercase mb-2">
                    {p.type}
                  </span>
                  <h3 className="font-display text-xl text-linen font-light">{p.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-linen/60 text-xs">{p.location}</span>
                    <span className="text-linen/30">·</span>
                    <span className="text-linen/60 text-xs">{p.year}</span>
                    <span className="ml-auto text-sand">↗</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Why ───────────────────────────────────────────────── */

function WhySection() {
  const principles = [
    { num: '01', title: 'PRECISION', desc: 'Accurate preparation and installation. Every millimetre counts on every project.' },
    { num: '02', title: 'DURABILITY', desc: 'Surfaces designed for long-term performance in demanding environments.' },
    { num: '03', title: 'CRAFTSMANSHIP', desc: 'Careful attention to every finish and detail, from substrate to final surface.' },
    { num: '04', title: 'DESIGN', desc: 'Materials selected to complement and enhance modern architecture.' },
  ]

  return (
    <section className="bg-dark py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-20">
          <p className="reveal text-[9px] text-sand tracking-[0.32em] uppercase mb-5">
            05 / Our Standards
          </p>
          <h2 className="reveal delay-100 font-display text-[clamp(2.8rem,7vw,6.5rem)] text-linen font-light leading-[0.9]">
            BUILT ON
            <br />
            PRECISION.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
          {principles.map((p, i) => (
            <div
              key={p.num}
              className={`reveal delay-${i + 1}00 border-t border-linen/12 pt-8`}
            >
              <span className="font-display text-[5.5rem] text-linen/8 font-light leading-none block mb-5">
                {p.num}
              </span>
              <h3 className="text-linen text-[10px] font-semibold tracking-[0.28em] uppercase mb-3">
                {p.title}
              </h3>
              <p className="text-stone text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Statistics ─────────────────────────────────────────── */

function StatisticsSection() {
  const stats = [
    { num: '10+', label: 'Flooring Systems' },
    { num: '100+', label: 'Completed Surfaces' },
    { num: '100%', label: 'Quality Commitment' },
    { num: '01', label: 'Standard: Exceptional' },
  ]

  return (
    <section className="bg-linen py-20 md:py-28 border-t border-charcoal/8">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {stats.map((s, i) => (
            <div key={i} className={`reveal delay-${i + 1}00`}>
              <span className="font-display text-[clamp(3rem,6vw,5.5rem)] text-charcoal font-light block leading-none mb-2">
                {s.num}
              </span>
              <span className="text-stone text-[9px] tracking-[0.22em] uppercase">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Process ───────────────────────────────────────────── */

function ProcessSection() {
  const steps = [
    { num: '01', title: 'CONSULT', desc: 'Understand the space and requirements.' },
    { num: '02', title: 'SURVEY', desc: 'Assess the existing surface and conditions.' },
    { num: '03', title: 'PREPARE', desc: 'Prepare the substrate correctly.' },
    { num: '04', title: 'INSTALL', desc: 'Apply the selected flooring system with precision.' },
    { num: '05', title: 'FINISH', desc: 'Complete, inspect and refine the surface.' },
  ]

  return (
    <section className="bg-warm py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-16">
          <p className="reveal text-[9px] text-stone tracking-[0.32em] uppercase mb-4">
            06 / How We Work
          </p>
          <h2 className="reveal delay-100 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] text-charcoal font-light leading-tight">
            FROM FOUNDATION
            <br />
            <em className="not-italic text-stone">TO FINISH.</em>
          </h2>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className={`flex-1 ${i < steps.length - 1 ? 'pr-6' : ''}`}>
              <div className="group border-t-2 border-charcoal/18 hover:border-charcoal/50 transition-colors duration-300 pt-7">
                <span className="font-display text-[3.5rem] text-charcoal/12 font-light block leading-none mb-5 group-hover:text-charcoal/22 transition-colors duration-300">
                  {step.num}
                </span>
                <h3 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col gap-0">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`reveal delay-${i + 1}00 flex gap-5 pl-5 border-l-2 border-charcoal/15 pb-8`}
            >
              <div>
                <span className="font-display text-3xl text-charcoal/15 font-light block leading-none mb-2">
                  {step.num}
                </span>
                <h3 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-charcoal mb-1">
                  {step.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── About ─────────────────────────────────────────────── */

function AboutSection() {
  return (
    <section id="about" className="bg-linen py-28 md:py-40 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="reveal-left order-2 lg:order-1">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={imgTerrazzo3 as string}
                alt="Polished terrazzo flooring in an architectural space"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-1000"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="reveal text-[9px] text-stone tracking-[0.32em] uppercase mb-6">
              07 / Who We Are
            </p>
            <h2 className="reveal delay-100 font-display text-[clamp(2.4rem,5vw,4rem)] text-charcoal font-light leading-[0.92] mb-8">
              WE DON'T JUST
              <br />
              LAY FLOORS.
              <br />
              <em className="not-italic text-stone">WE CREATE</em>
              <br />
              SURFACES.
            </h2>
            <p className="reveal delay-200 text-stone text-base leading-relaxed mb-5">
              Saudi Floors is a specialist flooring company focused on modern flooring systems,
              quality materials, precision installation and professional execution. We work with
              architects, developers and homeowners to deliver surfaces built to perform and designed
              to last.
            </p>
            <p className="reveal delay-300 text-stone text-base leading-relaxed mb-10">
              Every project begins with an honest assessment and ends with a surface that meets the
              demands of contemporary architecture. We do not cut corners. We do not compromise on
              materials. We deliver.
            </p>
            <div className="reveal delay-400 flex items-center gap-10">
              <div>
                <span className="font-display text-4xl text-charcoal font-light">10+</span>
                <p className="text-stone text-[9px] tracking-[0.18em] uppercase mt-1">Systems</p>
              </div>
              <div className="w-px h-10 bg-charcoal/15" />
              <div>
                <span className="font-display text-4xl text-charcoal font-light">100+</span>
                <p className="text-stone text-[9px] tracking-[0.18em] uppercase mt-1">Projects</p>
              </div>
              <div className="w-px h-10 bg-charcoal/15" />
              <div>
                <span className="font-display text-4xl text-charcoal font-light">PK</span>
                <p className="text-stone text-[9px] tracking-[0.18em] uppercase mt-1">Nationwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA ───────────────────────────────────────────────── */

function CTASection() {
  return (
    <section className="bg-dark py-28 md:py-40 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("${U.brushedConcrete}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 text-center">
        <p className="reveal text-[9px] text-sand tracking-[0.32em] uppercase mb-8">
          08 / Get Started
        </p>
        <h2 className="reveal delay-100 font-display text-[clamp(3rem,9vw,7.5rem)] text-linen font-light leading-[0.88] tracking-tight mb-6">
          READY TO
          <br />
          <em className="not-italic text-stone">TRANSFORM</em>
          <br />
          YOUR SPACE?
        </h2>
        <p className="reveal delay-200 text-stone text-base max-w-md mx-auto mb-12 leading-relaxed">
          Tell us about your project and discover the right surface for it.
        </p>
        <div className="reveal delay-300 flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="cta-btn inline-flex items-center gap-2 bg-linen text-charcoal px-8 py-4 text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-sand transition-colors duration-300"
          >
            REQUEST A QUOTE →
          </a>
          <a
            href="tel:+9660502873144"
            className="cta-btn inline-flex items-center gap-2 border border-linen/25 text-linen px-8 py-4 text-[10px] font-semibold tracking-[0.22em] uppercase hover:border-linen/50 transition-colors duration-300"
          >
            CONTACT US
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── Contact ───────────────────────────────────────────── */

const PROJECT_TYPES = [
  'Resin Bound',
  'Terrazzo',
  'Laser Screed',
  'Exposed Aggregate',
  'Polished Concrete',
  'Brushed Concrete',
  'Artificial Epoxy',
  'Microcement & Topcrete',
  'Other',
]

function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    projectType: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const inputCls =
    'border-b border-charcoal/18 bg-transparent py-3 text-charcoal text-sm placeholder:text-stone/45 focus:border-charcoal transition-colors duration-200'
  const labelCls = 'text-[9px] tracking-[0.28em] uppercase text-stone'

  return (
    <section id="contact" className="bg-warm py-28 md:py-40">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">
          {/* Info */}
          <div>
            <p className="reveal text-[9px] text-stone tracking-[0.32em] uppercase mb-6">
              09 / Contact
            </p>
            <h2 className="reveal delay-100 font-display text-[clamp(2.2rem,5vw,4rem)] text-charcoal font-light leading-[0.92] mb-10">
              LET'S TALK
              <br />
              ABOUT YOUR
              <br />
              <em className="not-italic text-stone">NEXT SURFACE.</em>
            </h2>

            <div className="reveal delay-200 flex flex-col gap-6">
              <div>
                <p className={labelCls + ' mb-1.5'}>Phone / WhatsApp</p>
                <a
                  href="tel:+9660502873144"
                  className="text-charcoal text-base hover:text-stone transition-colors"
                >
                  +966 050 287 3144
                </a>
              </div>
              <div>
                <p className={labelCls + ' mb-1.5'}>Email</p>
                <a
                  href="mailto:nomanmalikkhan349@gmail.com"
                  className="text-charcoal text-base hover:text-stone transition-colors break-all"
                >
                  nomanmalikkhan349@gmail.com
                </a>
              </div>
              <div>
                <p className={labelCls + ' mb-1.5'}>Location</p>
                <p className="text-charcoal text-base">Pakistan</p>
              </div>
              <div>
                <p className={labelCls + ' mb-1.5'}>Business Hours</p>
                <p className="text-charcoal text-base">Sun – Thu &nbsp;·&nbsp; 8:00am – 6:00pm</p>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/9660502873144"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-charcoal/20 text-charcoal px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase hover:bg-charcoal hover:text-linen transition-colors duration-300"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal delay-300">
            {sent ? (
              <div className="flex flex-col gap-4 py-16">
                <span className="font-display text-3xl text-charcoal font-light">Thank you.</span>
                <p className="text-stone text-base">
                  Your enquiry has been received. We will be in touch shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="self-start text-[10px] tracking-[0.2em] uppercase text-charcoal border-b border-charcoal pb-0.5 mt-4 hover:text-stone hover:border-stone transition-colors"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelCls}>Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={set('name')}
                      className={inputCls}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelCls}>Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      className={inputCls}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className={labelCls}>Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      className={inputCls}
                      placeholder="+966..."
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className={labelCls}>Location</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={set('location')}
                      className={inputCls}
                      placeholder="City / Region"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className={labelCls}>Project Type</label>
                  <select
                    value={form.projectType}
                    onChange={set('projectType')}
                    className={inputCls}
                    required
                  >
                    <option value="">Select a flooring system</option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className={labelCls}>Message</label>
                  <textarea
                    value={form.message}
                    onChange={set('message')}
                    rows={4}
                    className={inputCls + ' resize-none'}
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="cta-btn mt-2 self-start flex items-center gap-2 bg-charcoal text-linen px-8 py-4 text-[10px] font-semibold tracking-[0.22em] uppercase hover:bg-charcoal/80 transition-colors duration-300"
                >
                  SEND PROJECT ENQUIRY →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="bg-charcoal py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <Logo light />
            <p className="text-stone text-sm leading-relaxed mt-5 max-w-[260px]">
              Premium specialist flooring systems for residential, commercial and architectural
              spaces across Pakistan.
            </p>
          </div>

          <div>
            <p className="text-[9px] tracking-[0.3em] uppercase text-stone mb-5">Navigation</p>
            <nav className="flex flex-col gap-2.5">
              {NAV.slice(0, 5).map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-linen/55 text-sm hover:text-linen transition-colors duration-200"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[9px] tracking-[0.3em] uppercase text-stone mb-5">Contact</p>
            <div className="flex flex-col gap-2.5">
              <a
                href="tel:+9660502873144"
                className="text-linen/55 text-sm hover:text-linen transition-colors duration-200"
              >
                +966 050 287 3144
              </a>
              <a
                href="mailto:nomanmalikkhan349@gmail.com"
                className="text-linen/55 text-sm hover:text-linen transition-colors duration-200 break-all"
              >
                nomanmalikkhan349@gmail.com
              </a>
              <a
                href="https://wa.me/9660502873144"
                target="_blank"
                rel="noopener noreferrer"
                className="text-linen/55 text-sm hover:text-linen transition-colors duration-200"
              >
                WhatsApp →
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-linen/8 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-stone text-xs">© 2026 Saudi Floors. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-stone text-xs hover:text-linen transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-stone text-xs hover:text-linen transition-colors duration-200">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── App ───────────────────────────────────────────────── */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal()

  return (
    <>
      <CustomCursor />
      <Navbar open={menuOpen} setOpen={setMenuOpen} />
      <main>
        <HeroSection />
        <IntroSection />
        <ServicesSection />
        <TextureGallery />
        <ProjectsSection />
        <WhySection />
        <StatisticsSection />
        <ProcessSection />
        <AboutSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
