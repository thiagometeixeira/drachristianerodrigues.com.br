import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconSyringe() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 2 4 4" /><path d="m17 7 3-3" /><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
      <path d="m9 11 4 4" /><path d="m5 19-3 3" /><path d="m14 4 6 6" />
    </svg>
  )
}

function IconThread() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 0 1 10 10" /><path d="M12 2a10 10 0 0 0-10 10" />
      <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
      <path d="M12 9V2" /><path d="M12 22v-7" /><path d="M9 12H2" /><path d="M22 12h-7" />
    </svg>
  )
}

function IconDroplet() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </svg>
  )
}

function IconFace() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function IconWhatsApp() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

function IconStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.02 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.98 6.98l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  )
}

function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function IconMapPin() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

// ─── Components ────────────────────────────────────────────────────────────────

function Ornament() {
  return (
    <div className="ornament">
      <div className="ornament-line" />
      <div className="ornament-diamond" />
      <div className="ornament-line" />
    </div>
  )
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div style={{ display: 'flex', gap: '3px', color: 'var(--gold)' }}>
      {Array.from({ length: count }).map((_, i) => <IconStar key={i} />)}
    </div>
  )
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Procedimentos', href: '#procedimentos' },
    { label: 'Resultados', href: '#resultados' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Contato', href: '#contato' },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background 0.4s, box-shadow 0.4s, padding 0.4s',
        background: scrolled ? 'rgba(253, 248, 242, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(201, 169, 110, 0.2)' : 'none',
        padding: scrolled ? '0.75rem 0' : '1.5rem 0',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#inicio" style={{ textDecoration: 'none', color: 'var(--ink)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, letterSpacing: '0.05em', color: 'var(--ink)' }}>
              Dra. Christiane Gonçalves Rodrigues
            </span>
            <span style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.58rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginTop: '2px', fontWeight: 500 }}>
              Cirurgiã Dentista · CRO 65161
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden-mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link" style={{ textDecoration: 'none' }}>
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary hidden-mobile"
          style={{ fontSize: '0.6rem', padding: '10px 24px' }}
        >
          Agendar Consulta
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            padding: '4px',
          }}
          className="show-mobile"
          aria-label="Menu"
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{
              display: 'block',
              width: '22px',
              height: '1px',
              background: 'var(--ink)',
              transition: 'transform 0.3s, opacity 0.3s',
              transform: menuOpen ? (i === 1 ? 'scaleX(0)' : i === 0 ? 'rotate(45deg) translate(4px, 4px)' : 'rotate(-45deg) translate(4px, -4px)') : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--cream)',
          borderTop: '1px solid var(--rose-mid)',
          padding: '1.5rem 2rem 2rem',
        }}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '0.75rem 0',
                borderBottom: '1px solid rgba(201, 169, 110, 0.15)',
                textDecoration: 'none',
                fontFamily: 'Jost, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--ink-muted)',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ marginTop: '1.5rem', width: '100%', textAlign: 'center' }}
          >
            Agendar Consulta
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

function Hero() {
  return (
    <section
      id="inicio"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--ink)',
      }}
    >
      {/* Background pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 80% 70% at 70% 50%, rgba(180, 100, 70, 0.18) 0%, transparent 60%),
          radial-gradient(ellipse 60% 80% at 20% 80%, rgba(201, 169, 110, 0.12) 0%, transparent 50%),
          linear-gradient(160deg, #1A1210 0%, #2A1F1A 40%, #1E1612 100%)
        `,
      }} />

      {/* Decorative lines */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: '30%',
        bottom: 0,
        width: '1px',
        background: 'linear-gradient(to bottom, transparent, rgba(201, 169, 110, 0.2), transparent)',
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        right: '60%',
        bottom: 0,
        width: '1px',
        background: 'linear-gradient(to bottom, transparent, rgba(201, 169, 110, 0.08), transparent)',
      }} />

      {/* Right side portrait area */}
      <div style={{
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: '42%',
        overflow: 'hidden',
      }} className="hero-portrait">
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(to right, var(--ink) 0%, rgba(26, 18, 16, 0.3) 40%, transparent 100%),
            linear-gradient(160deg, rgba(180, 110, 85, 0.15), rgba(201, 169, 110, 0.1))
          `,
          zIndex: 1,
        }} />
        {/* Portrait placeholder — elegant botanical silhouette */}
        <svg
          viewBox="0 0 500 800"
          style={{ width: '100%', height: '100%', opacity: 0.15 }}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="pgr" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2A1F1A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="500" height="800" fill="url(#pgr)" />
          {/* Botanical decorative elements */}
          <ellipse cx="250" cy="300" rx="120" ry="200" fill="none" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
          <ellipse cx="250" cy="300" rx="80" ry="140" fill="none" stroke="#C9A96E" strokeWidth="0.5" opacity="0.3" />
          <line x1="250" y1="100" x2="250" y2="500" stroke="#C9A96E" strokeWidth="0.5" opacity="0.3" />
          <line x1="130" y1="300" x2="370" y2="300" stroke="#C9A96E" strokeWidth="0.5" opacity="0.3" />
        </svg>

        {/* Actual portrait image slot */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/placeholder.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          filter: 'sepia(20%) brightness(0.7)',
          zIndex: 0,
        }} />
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 2, paddingTop: '8rem', paddingBottom: '5rem' }}>
        <div style={{ maxWidth: '580px' }}>
          <p className="section-label animate-fade-up" style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>
            Especialista em Harmonização Orofacial Avançada
          </p>

          <h1
            className="animate-fade-up delay-1"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              fontWeight: 300,
              lineHeight: 1.08,
              color: 'var(--cream)',
              margin: '0 0 1.5rem',
              letterSpacing: '-0.01em',
            }}
          >
            Beleza que{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--rose-mid)' }}>revela</em>{' '}
            a sua<br />essência
          </h1>

          <div className="ornament animate-fade-up delay-2" style={{ justifyContent: 'flex-start', marginLeft: 0 }}>
            <div className="ornament-line" style={{ background: 'rgba(201, 169, 110, 0.4)' }} />
            <div className="ornament-diamond" />
            <div className="ornament-line" style={{ background: 'rgba(201, 169, 110, 0.4)' }} />
          </div>

          <p
            className="animate-fade-up delay-3"
            style={{
              fontFamily: 'Jost, sans-serif',
              fontWeight: 300,
              fontSize: '1rem',
              lineHeight: 1.85,
              color: 'rgba(253, 248, 242, 0.65)',
              marginBottom: '2.5rem',
              maxWidth: '440px',
            }}
          >
            Especialista em harmonização facial com foco em resultados naturais e seguros.
            Técnicas minimamente invasivas que realçam sua beleza única, respeitando
            cada traço da sua identidade.
          </p>

          <div className="animate-fade-up delay-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Agendar Consulta
            </a>
            <a href="#procedimentos" className="btn-gold">
              Conhecer Procedimentos
            </a>
          </div>

          {/* Stats */}
          <div
            className="animate-fade-up delay-5"
            style={{
              display: 'flex',
              gap: '3rem',
              marginTop: '4rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid rgba(201, 169, 110, 0.15)',
            }}
          >
            {[
              { num: '20+', label: 'Anos de Experiência' },
              { num: '9.780', label: 'Pacientes Atendidas' },
              { num: '100%', label: 'Satisfação' },
            ].map((stat) => (
              <div key={stat.num}>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '2.2rem',
                  fontWeight: 300,
                  color: 'var(--gold)',
                  lineHeight: 1,
                  marginBottom: '0.25rem',
                }}>
                  {stat.num}
                </div>
                <div style={{
                  fontFamily: 'Jost, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(253, 248, 242, 0.4)',
                  fontWeight: 500,
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        opacity: 0.4,
      }}>
        <span style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.55rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--cream)' }}>
          Desça
        </span>
        <div style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(to bottom, var(--gold), transparent)',
          animation: 'fadeIn 2s infinite alternate',
        }} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-portrait { display: none; }
        }
      `}</style>
    </section>
  )
}

function SobreSection() {
  const credentials = [
    'Cirurgiã Dentista — Faculdade de Odontologia',
    'Especialização em Harmonização Orofacial',
    'Fellowship em Harmonização Facial — EUA',
    'Especialista com Certificação em Técnicas Avançadas',
    'Toxina Botulínica',
    'Afinamento Facial — Instituto Velasco',
    'Agregados Plaquetários — Instituto Velasco',
    'Anatomy on Cadaver — Instituto Velasco',
    'Escultura Labial — Instituto Velasco',
    'Anatomia Topográfica — Instituto Velasco',
    'Bioestimuladores de Colágeno — Instituto Velasco',
    'Lift Facial — Instituto Velasco',
    'Preenchedores Faciais — Instituto Velasco',
    'Fios de Sustentação — Instituto Velasco',
    'Toxina Botulínica — Instituto Velasco',
    'Preenchimento e Ácido Hialurônico — Transformando Faces',
  ]

  return (
    <section id="sobre" style={{ padding: '8rem 0', background: 'var(--white)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
        }} className="sobre-grid">

          {/* Left — photo area */}
          <div style={{ position: 'relative' }}>
            {/* Decorative frame */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              left: '-20px',
              right: '20px',
              bottom: '20px',
              border: '1px solid var(--gold-light)',
              zIndex: 0,
            }} />
            <div style={{
              position: 'relative',
              zIndex: 1,
              aspectRatio: '3/4',
              background: 'var(--rose-light)',
              overflow: 'hidden',
            }}>
              {/* Portrait placeholder with elegant pattern */}
              <svg viewBox="0 0 400 530" style={{ width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F8EDE8" />
                    <stop offset="100%" stopColor="#E8C4B8" />
                  </linearGradient>
                  <radialGradient id="faceGrad" cx="50%" cy="35%" r="45%">
                    <stop offset="0%" stopColor="#F0D5C8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#D4896E" stopOpacity="0.3" />
                  </radialGradient>
                </defs>
                <rect width="400" height="530" fill="url(#bgGrad)" />
                {/* Silhouette */}
                <ellipse cx="200" cy="165" rx="72" ry="90" fill="url(#faceGrad)" opacity="0.7" />
                <path d="M90 530 Q200 380 310 530" fill="#D4896E" opacity="0.2" />
                {/* Botanical accent */}
                <circle cx="350" cy="80" r="30" fill="none" stroke="#C9A96E" strokeWidth="0.5" opacity="0.5" />
                <circle cx="350" cy="80" r="20" fill="none" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
                <line x1="350" y1="50" x2="350" y2="20" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
                <line x1="350" y1="110" x2="350" y2="140" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
              </svg>

              {/* Gold badge */}
              <div style={{
                position: 'absolute',
                bottom: '1.5rem',
                right: '-1.5rem',
                background: 'var(--ink)',
                color: 'var(--cream)',
                padding: '1rem 1.5rem',
                fontFamily: 'Cormorant Garamond, serif',
                textAlign: 'center',
                zIndex: 2,
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--gold)', lineHeight: 1 }}>CRO</div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', fontFamily: 'Jost, sans-serif', fontWeight: 500, marginTop: '2px' }}>65161</div>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div>
            <span className="section-label">Conheça a especialista</span>
            <span className="deco-line deco-line-left" style={{ margin: '1rem 0 0' }} />

            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)',
              fontWeight: 400,
              lineHeight: 1.2,
              color: 'var(--ink)',
              margin: '1.5rem 0',
            }}>
              Uma abordagem
              <br /><em style={{ color: 'var(--rose-warm)', fontStyle: 'italic' }}>humana e técnica</em>
              <br />para cada rosto
            </h2>

            <p style={{ fontWeight: 300, lineHeight: 1.9, color: 'var(--ink-muted)', marginBottom: '1.25rem' }}>
              Com mais de 20 anos dedicados à odontologia e harmonização orofacial, a Dra. Christiane Gonçalves Rodrigues
              acredita que cada rosto conta uma história única. Sua filosofia baseia-se
              na escuta ativa e na leitura criteriosa de cada paciente antes de qualquer
              procedimento.
            </p>
            <p style={{ fontWeight: 300, lineHeight: 1.9, color: 'var(--ink-muted)', marginBottom: '2.5rem' }}>
              Especialista em harmonização orofacial, combina ciência de
              ponta com sensibilidade artística para realçar o que já é belo em você —
              sem exageros, sem artificialidade.
            </p>

            <div style={{ marginBottom: '2.5rem' }}>
              <p className="section-label" style={{ marginBottom: '1rem', color: 'var(--ink-muted)' }}>
                Formação & Certificações
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {credentials.map((cred, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <span style={{ color: 'var(--gold)', marginTop: '2px', flexShrink: 0 }}><IconCheck /></span>
                    <span style={{ fontWeight: 300, color: 'var(--ink-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a href="#contato" className="btn-primary">
              Marcar uma Avaliação
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .sobre-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}

function ProcedimentosSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  const procedures = [
    {
      icon: <IconSyringe />,
      tag: 'Toxina Botulínica',
      title: 'Botox',
      subtitle: 'Suavização de Expressão',
      description:
        'A aplicação de toxina botulínica relaxa os músculos responsáveis pelas linhas de expressão, suavizando rugas na testa, ao redor dos olhos e entre as sobrancelhas. O resultado é um olhar mais descansado e jovial, com naturalidade total.',
      benefits: ['Sem cortes ou cicatrizes', 'Resultado em 7 a 10 dias', 'Duração de 4 a 6 meses', 'Procedimento rápido'],
      duration: '30 min',
      recovery: 'Imediata',
      bgColor: 'var(--rose-light)',
      accentColor: 'var(--rose-warm)',
    },
    {
      icon: <IconThread />,
      tag: 'Thread Lifting',
      title: 'Fios PDO',
      subtitle: 'Sustentação & Rejuvenescimento',
      description:
        'Os fios de polidioxanona (PDO) promovem um efeito lifting sem cirurgia, estimulando a produção de colágeno e sustentando os tecidos. Ideais para flacidez facial, definição do contorno e rejuvenescimento global.',
      benefits: ['Efeito lifting imediato', 'Estimula colágeno natural', 'Duração de 12 a 18 meses', 'Mínima recuperação'],
      duration: '60 min',
      recovery: '2 a 3 dias',
      bgColor: '#F0E8F5',
      accentColor: '#9B72C8',
    },
    {
      icon: <IconDroplet />,
      tag: 'Ácido Hialurônico',
      title: 'Preenchimento',
      subtitle: 'Volume & Contorno Labial',
      description:
        'O preenchimento com ácido hialurônico restaura volumes perdidos, define o contorno e hidrata profundamente. Aplicado em lábios, maçãs do rosto, olheiras e sulcos, cria resultados harmoniosos e absolutamente naturais.',
      benefits: ['Resultados imediatos', 'Biocompatível e reversível', 'Duração de 9 a 18 meses', 'Alta precisão técnica'],
      duration: '45 min',
      recovery: '24 a 48 horas',
      bgColor: 'var(--rose-light)',
      accentColor: 'var(--rose-warm)',
    },
    {
      icon: <IconFace />,
      tag: 'Protocolo Completo',
      title: 'Harmonização Facial',
      subtitle: 'Equilíbrio Total do Rosto',
      description:
        'A harmonização facial combina diferentes técnicas — botox, preenchimento, bioestimuladores e fios — em um protocolo personalizado. O objetivo é equilibrar as proporções do rosto e realçar a beleza natural de cada paciente.',
      benefits: ['Plano totalmente personalizado', 'Técnicas combinadas', 'Resultados progressivos', 'Acompanhamento contínuo'],
      duration: '90+ min',
      recovery: '3 a 5 dias',
      bgColor: '#F5EDE0',
      accentColor: 'var(--gold-dark)',
    },
  ]

  return (
    <section id="procedimentos" style={{ padding: '8rem 0', background: 'var(--cream)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">O que oferecemos</span>
          <span className="deco-line" style={{ margin: '1rem auto 0' }} />
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 400,
            lineHeight: 1.2,
            color: 'var(--ink)',
            margin: '1.5rem 0 1rem',
          }}>
            Procedimentos Especializados
          </h2>
          <p style={{
            fontWeight: 300,
            color: 'var(--ink-muted)',
            maxWidth: '520px',
            margin: '0 auto',
            lineHeight: 1.9,
          }}>
            Cada tratamento é pensado individualmente, alinhando técnica de excelência
            com os seus objetivos e características únicas.
          </p>
        </div>

        {/* Cards grid — asymmetric */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
        }} className="proc-grid">
          {procedures.map((proc, i) => (
            <div
              key={i}
              className="procedure-card"
              onMouseEnter={() => setActiveCard(i)}
              onMouseLeave={() => setActiveCard(null)}
              style={{
                background: 'var(--white)',
                padding: '2.5rem',
                cursor: 'default',
                borderTop: `3px solid ${activeCard === i ? proc.accentColor : 'transparent'}`,
                transition: 'border-color 0.4s, transform 0.5s, box-shadow 0.5s',
              }}
            >
              {/* Icon */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: proc.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: proc.accentColor,
                marginBottom: '1.5rem',
                transition: 'background 0.3s',
              }}>
                {proc.icon}
              </div>

              {/* Tag */}
              <span style={{
                fontFamily: 'Jost, sans-serif',
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                fontWeight: 500,
              }}>
                {proc.tag}
              </span>

              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.8rem',
                fontWeight: 500,
                color: 'var(--ink)',
                margin: '0.5rem 0 0.25rem',
                lineHeight: 1.1,
              }}>
                {proc.title}
              </h3>
              <p style={{
                fontFamily: 'Jost, sans-serif',
                fontSize: '0.75rem',
                color: 'var(--ink-light)',
                margin: '0 0 1.25rem',
                letterSpacing: '0.05em',
              }}>
                {proc.subtitle}
              </p>

              <p style={{
                fontWeight: 300,
                fontSize: '0.92rem',
                lineHeight: 1.85,
                color: 'var(--ink-muted)',
                marginBottom: '1.5rem',
              }}>
                {proc.description}
              </p>

              {/* Benefits */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {proc.benefits.map((benefit, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--ink-muted)', fontWeight: 300 }}>
                    <span style={{ color: proc.accentColor, flexShrink: 0 }}><IconCheck /></span>
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* Meta info */}
              <div style={{
                display: 'flex',
                gap: '2rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(201, 169, 110, 0.15)',
              }}>
                <div>
                  <div style={{ fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-light)', fontFamily: 'Jost, sans-serif', fontWeight: 500 }}>Duração</div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: 'var(--ink)', fontWeight: 500, marginTop: '2px' }}>{proc.duration}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-light)', fontFamily: 'Jost, sans-serif', fontWeight: 500 }}>Recuperação</div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: 'var(--ink)', fontWeight: 500, marginTop: '2px' }}>{proc.recovery}</div>
                </div>
              </div>

              {/* CTA */}
              <a
                href="https://wa.me/5511999999999?text=Olá!%20Tenho%20interesse%20em%20saber%20mais%20sobre%20o%20procedimento."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginTop: '1.5rem',
                  fontFamily: 'Jost, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: proc.accentColor,
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'gap 0.3s',
                }}
                className="proc-link"
              >
                Saiba mais <IconArrowRight />
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .proc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ResultadosSection() {
  const cases = [
    {
      treatment: 'Botox Frontal',
      label: 'Suavização de linhas',
      before: 'Linhas de expressão marcadas na testa e ao redor dos olhos',
      after: 'Aparência mais jovial e descansada, mantendo expressividade natural',
    },
    {
      treatment: 'Preenchimento Labial',
      label: 'Volume & Definição',
      before: 'Lábios finos com contorno pouco definido',
      after: 'Lábios com volume harmonioso e contorno bem delineado',
    },
    {
      treatment: 'Fios PDO',
      label: 'Lifting Sem Cirurgia',
      before: 'Flacidez facial e perda de definição do óvulo do rosto',
      after: 'Contorno facial mais firme e definido com efeito lifting',
    },
    {
      treatment: 'Harmonização Completa',
      label: 'Protocolo Full Face',
      before: 'Assimetrias e proporções faciais desequilibradas',
      after: 'Rosto harmonioso com proporções equilibradas e natural',
    },
  ]

  return (
    <section id="resultados" style={{ padding: '8rem 0', background: 'var(--ink)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Header */}
        <div style={{ marginBottom: '4rem' }}>
          <span className="section-label">Transformações reais</span>
          <span className="deco-line deco-line-left" style={{ margin: '1rem 0 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 400,
              lineHeight: 1.2,
              color: 'var(--cream)',
              margin: '1.5rem 0 0',
            }}>
              Antes & Depois
            </h2>
            <p style={{
              fontWeight: 300,
              color: 'rgba(253, 248, 242, 0.5)',
              maxWidth: '380px',
              lineHeight: 1.8,
              fontSize: '0.9rem',
            }}>
              Resultados reais de pacientes que confiaram no nosso trabalho. Cada caso
              é tratado com protocolos individualizados.
            </p>
          </div>
        </div>

        {/* Cases grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem',
        }} className="results-grid">
          {cases.map((c, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
                {/* Before */}
                <div className="ba-container" style={{ aspectRatio: '3/4', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201, 169, 110, 0.1)' }}>
                  <div className="ba-label" style={{ left: '0.75rem' }}>Antes</div>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.5rem',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(201,169,110,0.3)" strokeWidth="1">
                      <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                    <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.72rem', color: 'rgba(253,248,242,0.3)', textAlign: 'center', lineHeight: 1.6, fontWeight: 300 }}>
                      {c.before}
                    </p>
                  </div>
                </div>

                {/* After */}
                <div className="ba-container" style={{ aspectRatio: '3/4', background: 'linear-gradient(135deg, rgba(201,169,110,0.08), rgba(180,110,85,0.08))', border: '1px solid rgba(201, 169, 110, 0.2)' }}>
                  <div className="ba-label" style={{ right: '0.75rem' }}>Depois</div>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.5rem',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(201,169,110,0.6)" strokeWidth="1">
                      <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                    <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.72rem', color: 'rgba(253,248,242,0.55)', textAlign: 'center', lineHeight: 1.6, fontWeight: 300 }}>
                      {c.after}
                    </p>
                  </div>
                </div>
              </div>

              {/* Label */}
              <div style={{
                marginTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: 'var(--cream)', fontWeight: 400 }}>
                    {c.treatment}
                  </div>
                  <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.6rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '2px' }}>
                    {c.label}
                  </div>
                </div>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1px solid rgba(201, 169, 110, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold)',
                }}>
                  <IconArrowRight />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p style={{
          textAlign: 'center',
          marginTop: '3rem',
          fontFamily: 'Jost, sans-serif',
          fontSize: '0.7rem',
          color: 'rgba(253, 248, 242, 0.25)',
          fontWeight: 300,
          letterSpacing: '0.05em',
        }}>
          * Resultados podem variar de acordo com as características individuais de cada paciente.
          Imagens meramente ilustrativas — resultados reais compartilhados com autorização.
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Mariana Oliveira',
      age: 38,
      treatment: 'Harmonização Facial',
      stars: 5,
      text: 'Sempre tive receio de fazer procedimentos estéticos por medo do resultado artificial. A Dra. Isabella entendeu exatamente o que eu queria: parecer eu mesma, mas mais descansada. O resultado foi simplesmente perfeito. Já indiquei para todas as minhas amigas.',
    },
    {
      name: 'Fernanda Costa',
      age: 42,
      treatment: 'Botox & Preenchimento',
      stars: 5,
      text: 'Fiz botox e preenchimento labial pela primeira vez com a Dra. Isabella. Fiquei impressionada com a leveza do procedimento e a naturalidade do resultado. Ela explicou cada etapa com muita clareza e me deixou completamente à vontade.',
    },
    {
      name: 'Camila Mendes',
      age: 35,
      treatment: 'Fios PDO',
      stars: 5,
      text: 'Os fios PDO foram a solução que eu precisava para a flacidez. O lifting ficou incrível — minha pele ficou muito mais firme e o contorno do rosto voltou. A Dra. Isabella é extremamente competente e atenciosa. Voltarei com certeza.',
    },
    {
      name: 'Ana Beatriz Lima',
      age: 29,
      treatment: 'Preenchimento Labial',
      stars: 5,
      text: 'Sonhava em ter lábios mais definidos, mas tinha muito medo de exagerar. A Dra. Isabella dosou perfeitamente — o resultado é exatamente o que eu queria: volumoso e natural ao mesmo tempo. Estou apaixonada!',
    },
    {
      name: 'Renata Souza',
      age: 45,
      treatment: 'Protocolo Anti-Aging',
      stars: 5,
      text: 'Aos 45 anos, queria dar uma renovada no rosto sem parecer que fiz algo. O protocolo personalizado da Dra. Isabella foi perfeito: combinou botox e bioestimulador e o resultado é que eu pareço 8 anos mais jovem, com um visual completamente natural.',
    },
    {
      name: 'Juliana Ramos',
      age: 33,
      treatment: 'Harmonização Completa',
      stars: 5,
      text: 'Fiz a harmonização facial completa e me sinto uma nova pessoa — mas no bom sentido. Continuo sendo eu, só muito mais segura e bonita. A equipe é maravilhosa, o ambiente é lindo e o atendimento é impecável do início ao fim.',
    },
  ]

  return (
    <section id="depoimentos" style={{ padding: '8rem 0', background: 'var(--white)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">O que dizem nossas pacientes</span>
          <span className="deco-line" style={{ margin: '1rem auto 0' }} />
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 400,
            lineHeight: 1.2,
            color: 'var(--ink)',
            margin: '1.5rem 0 1rem',
          }}>
            Histórias de Confiança
          </h2>
          <p style={{ fontWeight: 300, color: 'var(--ink-muted)', maxWidth: '460px', margin: '0 auto', lineHeight: 1.9 }}>
            A satisfação das nossas pacientes é a melhor evidência da qualidade
            e do cuidado que colocamos em cada atendimento.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem',
        }} className="test-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card" style={{ paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
              <Stars count={t.stars} />
              <p style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.05rem',
                fontStyle: 'italic',
                fontWeight: 400,
                lineHeight: 1.85,
                color: 'var(--ink-muted)',
                margin: '1rem 0 1.5rem',
              }}>
                "{t.text}"
              </p>
              <div>
                <div style={{ fontFamily: 'Jost, sans-serif', fontWeight: 500, fontSize: '0.85rem', color: 'var(--ink)' }}>
                  {t.name}
                </div>
                <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.7rem', color: 'var(--gold)', marginTop: '2px', letterSpacing: '0.05em' }}>
                  {t.age} anos · {t.treatment}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating */}
        <div style={{
          marginTop: '4rem',
          padding: '2.5rem',
          background: 'var(--cream)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '3.5rem', fontWeight: 300, color: 'var(--ink)', lineHeight: 1 }}>4.9</div>
            <Stars count={5} />
            <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--ink-light)', marginTop: '6px' }}>
              Google Reviews
            </div>
          </div>
          <div style={{ width: '1px', height: '60px', background: 'rgba(201,169,110,0.3)' }} />
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--ink-muted)', maxWidth: '400px', lineHeight: 1.7 }}>
            "Mais de 280 avaliações verificadas de pacientes reais no Google Meu Negócio"
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .test-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .test-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ProcessSection() {
  const steps = [
    { num: '01', title: 'Consulta de Avaliação', desc: 'Escuta ativa das suas queixas, análise das proporções faciais e alinhamento de expectativas reais.' },
    { num: '02', title: 'Protocolo Personalizado', desc: 'Elaboração de um plano de tratamento exclusivo, adaptado ao seu rosto, histórico e objetivos.' },
    { num: '03', title: 'Procedimento', desc: 'Aplicação das técnicas escolhidas com máximo conforto, precisão e segurança clínica.' },
    { num: '04', title: 'Acompanhamento', desc: 'Revisão pós-procedimento para avaliar os resultados e ajustes necessários.' },
  ]

  return (
    <section style={{ padding: '8rem 0', background: 'var(--rose-light)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label">Nossa metodologia</span>
          <span className="deco-line" style={{ margin: '1rem auto 0' }} />
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 400,
            lineHeight: 1.2,
            color: 'var(--ink)',
            margin: '1.5rem 0 0',
          }}>
            Da Consulta ao Resultado
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px',
          background: 'rgba(201, 169, 110, 0.2)',
        }} className="process-grid">
          {steps.map((step, i) => (
            <div key={i} style={{
              background: 'var(--rose-light)',
              padding: '2.5rem 2rem',
              position: 'relative',
            }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '3.5rem',
                fontWeight: 300,
                color: 'rgba(201, 169, 110, 0.3)',
                lineHeight: 1,
                marginBottom: '1rem',
              }}>
                {step.num}
              </div>
              <div style={{
                width: '32px',
                height: '1px',
                background: 'var(--gold)',
                marginBottom: '1.25rem',
              }} />
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.3rem',
                fontWeight: 500,
                color: 'var(--ink)',
                margin: '0 0 0.75rem',
              }}>
                {step.title}
              </h3>
              <p style={{
                fontWeight: 300,
                fontSize: '0.88rem',
                color: 'var(--ink-muted)',
                lineHeight: 1.8,
                margin: 0,
              }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ContatoSection() {
  const [formData, setFormData] = useState({ nome: '', telefone: '', email: '', procedimento: '', mensagem: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Olá! Me chamo ${formData.nome}.%0A` +
      `Telefone: ${formData.telefone}%0A` +
      `Email: ${formData.email}%0A` +
      `Interesse: ${formData.procedimento}%0A` +
      `Mensagem: ${formData.mensagem}`
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank')
    setSubmitted(true)
  }

  return (
    <section id="contato" style={{ padding: '8rem 0', background: 'var(--ink)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '6rem',
          alignItems: 'start',
        }} className="contact-grid">

          {/* Left info */}
          <div>
            <span className="section-label">Vamos conversar</span>
            <span className="deco-line deco-line-left" style={{ margin: '1rem 0 0', background: 'rgba(201,169,110,0.3)' }} />

            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)',
              fontWeight: 400,
              lineHeight: 1.2,
              color: 'var(--cream)',
              margin: '1.5rem 0 1.5rem',
            }}>
              Dê o primeiro passo rumo à sua{' '}
              <em style={{ color: 'var(--rose-mid)', fontStyle: 'italic' }}>melhor versão</em>
            </h2>

            <p style={{ fontWeight: 300, color: 'rgba(253,248,242,0.55)', lineHeight: 1.9, marginBottom: '3rem' }}>
              Agende sua consulta de avaliação e descubra como podemos realçar sua beleza
              natural com segurança e técnica de excelência. Atendimento personalizado
              do início ao fim.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { icon: <IconPhone />, label: 'WhatsApp', value: '(11) 9 9999-9999', href: 'https://wa.me/5511999999999' },
                { icon: <IconMail />, label: 'E-mail', value: 'kikah.orto@gmail.com', href: 'mailto:kikah.orto@gmail.com' },
                { icon: <IconMapPin />, label: 'Clínica', value: 'Av. Rouxinol, 1041, cj 908', href: '#' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    textDecoration: 'none',
                    padding: '1.25rem',
                    border: '1px solid rgba(201, 169, 110, 0.12)',
                    transition: 'border-color 0.3s, background 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.35)'
                    e.currentTarget.style.background = 'rgba(201, 169, 110, 0.05)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201, 169, 110, 0.12)'
                    e.currentTarget.style.background = 'transparent'
                  }}
                >
                  <div style={{ color: 'var(--gold)', marginTop: '1px', flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '3px', fontWeight: 500 }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: 'Jost, sans-serif', fontWeight: 300, color: 'rgba(253,248,242,0.7)', fontSize: '0.9rem' }}>
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Hours */}
            <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid rgba(201, 169, 110, 0.12)' }}>
              <p className="section-label" style={{ marginBottom: '1rem', color: 'rgba(253,248,242,0.4)' }}>Horário de Atendimento</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  ['Segunda a Sexta', '09h às 19h'],
                  ['Sábado', '09h às 14h'],
                  ['Domingo', 'Fechado'],
                ].map(([day, hours]) => (
                  <div key={day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'rgba(253,248,242,0.45)', fontWeight: 300 }}>{day}</span>
                    <span style={{ color: 'var(--gold)', fontWeight: 400 }}>{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201, 169, 110, 0.15)', padding: '3rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', color: 'var(--cream)', marginBottom: '0.75rem' }}>
                  Mensagem Enviada!
                </h3>
                <p style={{ color: 'rgba(253,248,242,0.5)', fontWeight: 300, lineHeight: 1.8 }}>
                  Você será redirecionada para o WhatsApp. Retornaremos em breve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.6rem',
                  fontWeight: 400,
                  color: 'var(--cream)',
                  margin: '0 0 0.5rem',
                }}>
                  Solicitar Avaliação
                </h3>
                <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.75rem', color: 'rgba(253,248,242,0.35)', fontWeight: 300, marginBottom: '2.5rem' }}>
                  Preencha o formulário e entraremos em contato pelo WhatsApp.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div>
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      className="form-input"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      required
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <input
                      type="tel"
                      placeholder="WhatsApp"
                      className="form-input"
                      value={formData.telefone}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      required
                    />
                    <input
                      type="email"
                      placeholder="E-mail"
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <select
                      className="form-input"
                      value={formData.procedimento}
                      onChange={(e) => setFormData({ ...formData, procedimento: e.target.value })}
                      style={{ cursor: 'pointer', appearance: 'none' }}
                    >
                      <option value="" style={{ background: 'var(--ink)' }}>Procedimento de interesse</option>
                      <option value="Botox" style={{ background: 'var(--ink)' }}>Botox / Toxina Botulínica</option>
                      <option value="Fios PDO" style={{ background: 'var(--ink)' }}>Fios PDO — Thread Lifting</option>
                      <option value="Preenchimento" style={{ background: 'var(--ink)' }}>Preenchimento Labial/Facial</option>
                      <option value="Harmonização Facial" style={{ background: 'var(--ink)' }}>Harmonização Facial Completa</option>
                      <option value="Consulta Avaliação" style={{ background: 'var(--ink)' }}>Consulta de Avaliação</option>
                      <option value="Não sei" style={{ background: 'var(--ink)' }}>Ainda não sei — quero orientação</option>
                    </select>
                  </div>
                  <div>
                    <textarea
                      placeholder="Deixe uma mensagem (opcional)"
                      className="form-input"
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      rows={3}
                      style={{ resize: 'none' }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    marginTop: '2.5rem',
                    width: '100%',
                    padding: '16px',
                    background: 'var(--gold)',
                    color: 'var(--ink)',
                    fontFamily: 'Jost, sans-serif',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background 0.3s, color 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--gold-dark)'
                    e.currentTarget.style.color = 'var(--cream)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--gold)'
                    e.currentTarget.style.color = 'var(--ink)'
                  }}
                >
                  Enviar via WhatsApp
                </button>

                <p style={{
                  textAlign: 'center',
                  marginTop: '1rem',
                  fontFamily: 'Jost, sans-serif',
                  fontSize: '0.65rem',
                  color: 'rgba(253,248,242,0.25)',
                  fontWeight: 300,
                }}>
                  Seus dados são tratados com total sigilo e segurança.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: '#120D0B', padding: '4rem 0 2rem', borderTop: '1px solid rgba(201, 169, 110, 0.1)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr',
          gap: '4rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(201, 169, 110, 0.1)',
        }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, color: 'var(--cream)', marginBottom: '4px' }}>
              Dra. Christiane Gonçalves Rodrigues
            </div>
            <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.55rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', fontWeight: 500 }}>
              Cirurgiã Dentista · CRO 65161
            </div>
            <p style={{ fontWeight: 300, fontSize: '0.88rem', color: 'rgba(253,248,242,0.35)', lineHeight: 1.85 }}>
              Especialista em harmonização orofacial avançada.
              Beleza natural, técnica de excelência e cuidado individualizado.
            </p>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', fontWeight: 500 }}>
              Procedimentos
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Botox / Toxina Botulínica', 'Fios PDO — Thread Lifting', 'Preenchimento Labial', 'Harmonização Facial', 'Bioestimuladores'].map((item) => (
                <li key={item}>
                  <a href="#procedimentos" style={{ textDecoration: 'none', fontFamily: 'Jost, sans-serif', fontSize: '0.85rem', fontWeight: 300, color: 'rgba(253,248,242,0.4)', transition: 'color 0.3s' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--cream)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(253,248,242,0.4)'}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem', fontWeight: 500 }}>
              Contato
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'rgba(253,248,242,0.4)', fontSize: '0.85rem', fontWeight: 300, transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--cream)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(253,248,242,0.4)'}>
                <span style={{ color: 'var(--gold)' }}><IconPhone /></span>
                (11) 9 9999-9999
              </a>
              <a href="mailto:kikah.orto@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'rgba(253,248,242,0.4)', fontSize: '0.85rem', fontWeight: 300, transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--cream)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(253,248,242,0.4)'}>
                <span style={{ color: 'var(--gold)' }}><IconMail /></span>
                kikah.orto@gmail.com
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'rgba(253,248,242,0.4)', fontSize: '0.85rem', fontWeight: 300 }}>
                <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}><IconMapPin /></span>
                Av. Rouxinol, 1041, cj 908
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '2rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.7rem', color: 'rgba(253,248,242,0.2)', fontWeight: 300 }}>
            © 2024 Dra. Christiane Gonçalves Rodrigues. Todos os direitos reservados.
          </p>
          <p style={{ fontFamily: 'Jost, sans-serif', fontSize: '0.7rem', color: 'rgba(253,248,242,0.2)', fontWeight: 300 }}>
            CRO 65161 · CFO · Odontologia com responsabilidade
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </footer>
  )
}

// ─── WhatsApp Floating Button ──────────────────────────────────────────────────

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Fale conosco pelo WhatsApp"
      title="Fale conosco pelo WhatsApp"
    >
      <IconWhatsApp />
    </a>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

function LandingPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <SobreSection />
      <ProcedimentosSection />
      <ResultadosSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContatoSection />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
