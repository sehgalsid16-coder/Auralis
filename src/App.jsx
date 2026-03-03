import React, { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, ChevronDown, ShieldCheck, Award, TrendingUp, Search, MapPin, Camera, BarChart2, Users, CalendarCheck, Compass, PhoneCall, Key, Star, Mail, Clock, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      if (menuOpen) {
        gsap.to(menuRef.current, { yPercent: 100, duration: 0.5, ease: "power3.out" });
        gsap.fromTo(".mobile-link", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.4, delay: 0.2, ease: "power2.out" });
      } else {
        gsap.to(menuRef.current, { yPercent: 0, duration: 0.4, ease: "power2.in" });
      }
    }, navRef);
    return () => ctx.revert();
  }, [menuOpen]);
  const btnRef = useRef(null);
  const magEnter = () => gsap.to(btnRef.current, { scale: 1.04, duration: 0.3, boxShadow: "0 0 20px rgba(201,168,76,0.3)" });
  const magLeave = () => gsap.to(btnRef.current, { scale: 1, duration: 0.3, boxShadow: "none" });
  return (
    <div ref={navRef}>
      <nav style={{
        position: 'fixed', top: 24, left: '50%', transform: 'translateX(-50%)', maxWidth: 900, width: 'calc(100% - 32px)', zIndex: 1000, padding: scrolled ? '12px 24px' : '12px 24px', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(13,13,13,0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(20px)' : 'none', border: scrolled ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent', boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none', transition: 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)'
      }}>
        <a href="#" style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '1.5rem', fontStyle: 'italic', color: scrolled ? '#C9A84C' : '#F7F4EE', textDecoration: 'none', transition: 'color 0.4s' }}>Auralis</a>
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: '2rem' }}>
          {['Properties', 'How It Works', 'Testimonials', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#F7F4EE', textDecoration: 'none', letterSpacing: '-0.03em', transition: 'color 0.2s' }}
              onMouseOver={e => e.target.style.color = '#C9A84C'} onMouseOut={e => e.target.style.color = '#F7F4EE'}>{l}</a>
          ))}
          <a ref={btnRef} href="#contact" onMouseEnter={magEnter} onMouseLeave={magLeave} style={{ background: '#C9A84C', color: '#0D0D0D', padding: '10px 22px', borderRadius: 9999, fontFamily: 'Plus Jakarta Sans,sans-serif', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none', display: 'inline-block', transition: 'transform 0.3s' }}>Book Consultation</a>
        </div>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', color: '#F7F4EE', cursor: 'pointer', zIndex: 50, position: 'relative' }}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      <div ref={menuRef} style={{ position: 'fixed', inset: 0, background: 'rgba(13,13,13,0.97)', backdropFilter: 'blur(24px)', zIndex: 999, transform: 'translateY(-100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '2rem' }}>
        {['Properties', 'How It Works', 'Testimonials', 'Contact'].map(l => (
          <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} onClick={() => setMenuOpen(false)} className="mobile-link" style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '2rem', fontStyle: 'italic', color: '#C9A84C', textDecoration: 'none' }}>{l}</a>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(".hero-bg", { y: "30%", ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.from(".hero-anim", { y: 40, opacity: 0, stagger: 0.15, duration: 1.2, delay: 0.3, ease: "power3.out" });
      gsap.to(".hero-chevron", { y: 8, repeat: -1, yoyo: true, duration: 1.4, ease: "sine.inOut" });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} aria-label="Hero" className="noise-texture noise-texture-strong" style={{ padding: 0, minHeight: '100dvh', width: '100%', overflow: 'hidden', background: '#0D0D0D', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div className="hero-bg" style={{ position: 'absolute', inset: 0, top: '-10%', height: '120%', backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', willChange: 'transform' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0D0D0D 0%, rgba(13,13,13,0.55) 45%, transparent 100%)' }} />
      <div style={{ position: 'relative', zIndex: 2, padding: '0 5% 8%', maxWidth: '50%' }} className="hero-content-wrap">
        <p className="hero-anim" style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.7rem', color: '#C9A84C', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.25rem', fontWeight: 500 }}>Residential · Luxury · Real Estate</p>
        <h1 className="hero-anim" style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: 'clamp(2.5rem,6vw,7rem)', color: '#F7F4EE', lineHeight: 1, marginBottom: '0.25rem' }}>Where Architecture</h1>
        <h1 className="hero-anim" style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(3rem,7vw,8.5rem)', color: '#F7F4EE', lineHeight: 1, letterSpacing: '-0.02em', marginBottom: '1.75rem' }}>Becomes Legacy.</h1>
        <p className="hero-anim" style={{ fontFamily: 'DM Sans,sans-serif', fontSize: 'clamp(0.95rem,1.4vw,1.15rem)', color: '#D6CFC4', maxWidth: 460, lineHeight: 1.7, marginBottom: '2.5rem' }}>Curated residential properties for discerning buyers, sellers, and investors.</p>
        <div className="hero-anim" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#properties" style={{ background: '#C9A84C', color: '#0D0D0D', padding: '14px 28px', borderRadius: 9999, fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', textAlign: 'center' }}>Explore Listings</a>
          <a href="#portfolio" style={{ background: 'transparent', border: '1px solid #F7F4EE', color: '#F7F4EE', padding: '14px 28px', borderRadius: 9999, fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', textAlign: 'center' }}>View Portfolio</a>
        </div>
      </div>
      <div className="hero-chevron" style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', color: '#F7F4EE', opacity: 0.6 }}><ChevronDown size={32} strokeWidth={1} /></div>
      <style>{`.hero-content-wrap { max-width:50% } @media(max-width:768px){ .hero-content-wrap { max-width:100% !important; padding: 0 20px 60px !important; } .hero-content-wrap .hero-anim a { width:100%; } }`}</style>
    </section>
  );
}

function SocialProof() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".trust-badge", { y: 20, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 80%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const logos = ["Forbes", "Sotheby's", "Christie's", "Architectural Digest", "Financial Times", "Knight Frank"];
  return (
    <section ref={ref} aria-label="Social Proof" className="noise-texture" style={{ background: '#F7F4EE', borderTop: '1px solid #D6CFC4', paddingTop: 80, paddingBottom: 80 }}>
      <div className="inner-content">
        <p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#D6CFC4', letterSpacing: '0.18em', textTransform: 'uppercase', textAlign: 'center', marginBottom: '3rem' }}>Trusted By Industry Leaders And Featured In</p>
        <div className="logo-row-desktop hidden md:flex" style={{ justifyContent: 'center', gap: '4rem', marginBottom: '3.5rem', alignItems: 'center' }}>
          {logos.map((l, i) => <span key={i} style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: i % 2 === 0 ? '1.4rem' : '1.2rem', color: '#C9A84C', whiteSpace: 'nowrap' }}>{l}</span>)}
        </div>
        <div className="md:hidden" style={{ width: '100%', overflow: 'hidden', marginBottom: '3.5rem', maskImage: 'linear-gradient(to right,transparent 0,black 60px,black calc(100% - 60px),transparent 100%)' }}>
          <div className="animate-marquee" style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' }}>
            {[...logos, ...logos, ...logos].map((l, i) => <span key={i} style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: '1.3rem', color: '#C9A84C', margin: '0 2rem' }}>{l}</span>)}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          {[{ icon: ShieldCheck, t: "Licensed & Insured" }, { icon: Award, t: "10+ Years Experience" }, { icon: TrendingUp, t: "500+ Transactions Closed" }].map((b, i) => (
            <div key={i} className="trust-badge" style={{ border: '1px solid rgba(201,168,76,0.35)', borderRadius: 9999, padding: '10px 22px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'transparent' }}>
              <b.icon size={16} color="#C9A84C" strokeWidth={1.5} /><span style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 500, fontSize: '0.85rem', color: '#1C1C1E', whiteSpace: 'nowrap' }}>{b.t}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:639px){ .trust-badge-wrap { flex-direction:column !important; align-items:center !important; gap:0.75rem !important; } }`}</style>
    </section>
  );
}

function Stats() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray(".stat-counter").forEach(el => {
        const target = parseFloat(el.dataset.val);
        const obj = { val: 0 };
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        gsap.to(obj, {
          val: target, duration: 2, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
          onUpdate: () => { el.textContent = prefix + Math.round(obj.val).toLocaleString() + suffix; }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const stats = [
    { num: 500, suffix: "+", label: "Properties Sold" },
    { num: 2400, prefix: "₹", suffix: "Cr+", label: "Total Transaction Value" },
    { num: 98, suffix: "%", label: "Client Satisfaction" },
    { num: 12, suffix: "+", label: "Years of Excellence" }
  ];
  return (
    <section ref={ref} aria-label="Stats" className="noise-texture" style={{ background: 'linear-gradient(160deg,#0D0D0D 0%,#1C1C1E 100%)', paddingTop: 100, paddingBottom: 100, marginTop: 0 }}>
      <div className="inner-content" style={{ textAlign: 'center' }}>
        <p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#C9A84C', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '3.5rem' }}>By The Numbers</p>
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '1rem 2rem', borderRight: i < 3 ? '1px solid rgba(201,168,76,0.2)' : 'none' }} className="stat-item">
              <div className="stat-counter" data-val={s.num} data-suffix={s.suffix || ''} data-prefix={s.prefix || ''} style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 'clamp(2.5rem,5vw,5rem)', color: '#C9A84C', fontWeight: 500, marginBottom: '0.5rem', lineHeight: 1 }}>0</div>
              <p style={{ fontFamily: 'DM Sans,sans-serif', fontSize: 'clamp(0.85rem,1.2vw,1rem)', color: '#D6CFC4', letterSpacing: '0.05em' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:1023px){ .stats-grid { grid-template-columns: repeat(2,1fr) !important; gap:3rem !important; } .stat-item { border-right:none !important; } } @media(max-width:639px){ .stats-grid { grid-template-columns:1fr !important; gap:2.5rem !important; } }`}</style>
    </section>
  );
}

function Features() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".feat-card", { y: 30, stagger: 0.1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const feats = [
    { icon: Search, title: "Curated Property Listings", desc: "Hand-picked residential properties vetted for quality, location, and long-term investment potential." },
    { icon: MapPin, title: "Prime Location Intelligence", desc: "Neighbourhood insights, proximity scores, and local amenity data embedded in every listing." },
    { icon: Camera, title: "Immersive Visual Tours", desc: "High-resolution galleries and virtual walkthroughs that bring every property to life before the visit." },
    { icon: BarChart2, title: "Portfolio Management", desc: "Track, update, and present your entire property inventory from one elegant, centralised dashboard." },
    { icon: Users, title: "Dedicated Client Advisors", desc: "Personal real estate consultants available seven days a week for buyers, sellers, and investors alike." },
    { icon: CalendarCheck, title: "Instant Viewing Scheduler", desc: "Book in-person or virtual viewings directly from any listing with zero friction and instant confirmation." }
  ];
  return (
    <section ref={ref} id="properties" aria-label="Features" className="noise-texture" style={{ background: '#F7F4EE', borderTop: '1px solid #D6CFC4' }}>
      <div className="inner-content">
        <div style={{ maxWidth: 640, marginBottom: '4rem' }}>
          <p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#C9A84C', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>Why Choose Us</p>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#0D0D0D', lineHeight: 1.1, marginBottom: '0.25rem' }}>The Benchmark of</h2>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: 'clamp(2.2rem,4.5vw,4rem)', color: '#0D0D0D', lineHeight: 1.1 }}>Residential Excellence.</h2>
        </div>
        <div className="feat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem' }}>
          {feats.map((f, i) => (
            <div key={i} className="feat-card" style={{ background: '#EFEBE3', border: '1px solid #D6CFC4', borderRadius: '1.5rem', padding: '2.5rem', transition: 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)', cursor: 'pointer' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.1)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <f.icon size={28} color="#C9A84C" strokeWidth={1.5} style={{ marginBottom: '1.25rem' }} />
              <h3 style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '1.1rem', color: '#0D0D0D', marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{f.title}</h3>
              <p style={{ fontFamily: 'DM Sans,sans-serif', fontSize: '0.9rem', color: '#4A453F', lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:1023px){ .feat-grid { grid-template-columns:repeat(2,1fr) !important; gap:1.75rem !important; } } @media(max-width:767px){ .feat-grid { grid-template-columns:1fr !important; gap:1.25rem !important; } .feat-card { padding:1.5rem !important; } }`}</style>
    </section>
  );
}

function HowItWorks() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".step-card", { x: -30, opacity: 0, stagger: 0.2, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const steps = [
    { num: "01", icon: Compass, title: "Discover", desc: "Browse our curated residential portfolio filtered by location, price, lifestyle, and investment criteria." },
    { num: "02", icon: PhoneCall, title: "Connect", desc: "Speak directly with your dedicated property advisor for guided viewings, negotiations, and paperwork support." },
    { num: "03", icon: Key, title: "Acquire", desc: "Close with confidence. Our legal team ensures a seamless, transparent, and fully supported transaction." }
  ];
  return (
    <section ref={ref} id="how-it-works" aria-label="How It Works" className="noise-texture" style={{ background: 'linear-gradient(160deg,#0D0D0D 0%,#1C1C1E 100%)', marginTop: 0 }}>
      <div className="inner-content">
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', marginBottom: '5rem' }}>
          <p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#C9A84C', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>The Process</p>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: 'clamp(1.8rem,3.5vw,3rem)', color: '#F7F4EE', lineHeight: 1.1, marginBottom: '0.25rem' }}>Your Journey to</h2>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#F7F4EE', lineHeight: 1.1 }}>The Perfect Home.</h2>
        </div>
        <div className="steps-row" style={{ display: 'flex', alignItems: 'flex-start', gap: 0, position: 'relative' }}>
          <svg className="hidden md:block" style={{ position: 'absolute', top: 32, left: '16%', width: '68%', height: 2, zIndex: 0 }}><line x1="0" y1="1" x2="100%" y2="1" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" strokeDasharray="6 4" /></svg>
          {steps.map((s, i) => (
            <div key={i} className="step-card" style={{ flex: 1, textAlign: 'center', padding: '0 2.5rem', position: 'relative', zIndex: 1 }}>
              <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '5rem', color: 'rgba(201,168,76,0.07)', position: 'absolute', top: 0, left: '1.5rem', lineHeight: 1, pointerEvents: 'none' }}>{s.num}</span>
              <div style={{ width: 64, height: 64, border: '1.5px solid rgba(201,168,76,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <s.icon size={26} color="#C9A84C" strokeWidth={1.5} />
              </div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '1.15rem', color: '#F7F4EE', marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>{s.title}</h3>
              <p style={{ fontFamily: 'DM Sans,sans-serif', fontSize: '0.9rem', color: '#D6CFC4', lineHeight: 1.7, maxWidth: 260, margin: '0 auto' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:767px){ .steps-row { flex-direction:column !important; gap:3rem !important; } .step-card { text-align:left !important; padding:0 0 0 1.5rem !important; border-left:2px solid rgba(201,168,76,0.3) !important; } .step-card > div:first-of-type { margin:0 0 1.25rem !important; } .step-card p { max-width:100% !important; margin:0 !important; } }`}</style>
    </section>
  );
}

function Testimonials() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".test-card", { x: 40, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const tests = [
    { q: "Working with this team was unlike any real estate experience I've had. They found us our dream home in Lutyens' Delhi within three weeks — the process was truly flawless.", name: "Arjun Mehta", sub: "New Delhi · 4BHK Villa Buyer", av: "AM" },
    { q: "From the first consultation to the final handover, every detail was handled with precision and care. A genuinely white-glove service from start to finish.", name: "Priya Singhania", sub: "Mumbai · Luxury Apartment Investor", av: "PS" },
    { q: "I listed three premium properties through their portfolio platform and received qualified leads within days. Exceptional presentation, exceptional results.", name: "Rohit Verma", sub: "Bengaluru · Portfolio Seller", av: "RV" }
  ];
  return (
    <section ref={ref} id="testimonials" aria-label="Testimonials" className="noise-texture" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(214,207,196,0.3) 0%, transparent 70%), #F7F4EE' }}>
      <div className="inner-content">
        <div style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center', marginBottom: '4.5rem' }}>
          <p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#C9A84C', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>Client Stories</p>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: 'clamp(1.8rem,3.5vw,3rem)', color: '#0D0D0D', lineHeight: 1.1, marginBottom: '0.25rem' }}>Voices of</h2>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#0D0D0D', lineHeight: 1.1 }}>Those Who Found Home.</h2>
        </div>
        <div className="test-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem' }}>
          {tests.map((t, i) => (
            <div key={i} className="test-card" style={{ background: '#FFFFFF', border: '1px solid rgba(214,207,196,0.6)', borderRadius: '2rem', padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: '5rem', color: '#C9A84C', opacity: 0.3, lineHeight: 0.5, display: 'block', marginBottom: '0.75rem' }}>"</span>
              <p style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: '1.1rem', color: '#1C1C1E', lineHeight: 1.75, marginBottom: '1.5rem', flex: 1 }}>{t.q}</p>
              <div style={{ display: 'flex', gap: 3, marginBottom: '1.25rem' }}>{[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#C9A84C" color="#C9A84C" />)}</div>
              <div style={{ borderTop: '1px solid rgba(214,207,196,0.5)', paddingTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#C9A84C,#EFEBE3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#0D0D0D' }}>{t.av}</div>
                <div><p style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '0.9rem', color: '#0D0D0D' }}>{t.name}</p><p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#D6CFC4' }}>{t.sub}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:767px){ .test-grid { display:flex !important; overflow-x:scroll !important; scroll-snap-type:x mandatory !important; gap:1rem !important; padding-bottom:1rem !important; } .test-grid::-webkit-scrollbar{display:none} .test-card { min-width:85vw !important; scroll-snap-align:start !important; flex-shrink:0 !important; padding:1.75rem !important; } }`}</style>
    </section>
  );
}

function CTABanner() {
  const ref = useRef(null);
  const btnRef = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".cta-anim", { y: 40, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%", once: true } });
      gsap.to(btnRef.current, { scale: 1.03, repeat: -1, yoyo: true, duration: 2, ease: "sine.inOut" });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} aria-label="CTA Banner" className="noise-texture" style={{ position: 'relative', overflow: 'hidden', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(13,13,13,0.92) 0%,rgba(28,28,30,0.75) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 720, margin: '0 auto', textAlign: 'center', padding: '100px 5%' }}>
        <p className="cta-anim" style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#C9A84C', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>Final Step</p>
        <h2 className="cta-anim" style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: 'clamp(2rem,4.5vw,4rem)', color: '#F7F4EE', lineHeight: 1.1, marginBottom: '0.25rem' }}>Your Dream Property</h2>
        <h2 className="cta-anim" style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: 'clamp(2.2rem,5vw,4.5rem)', color: '#C9A84C', lineHeight: 1.1, marginBottom: '1.75rem' }}>Is One Call Away.</h2>
        <p className="cta-anim" style={{ fontFamily: 'DM Sans,sans-serif', fontSize: 'clamp(1rem,1.4vw,1.15rem)', color: '#D6CFC4', maxWidth: 540, margin: '0 auto', lineHeight: 1.7, marginBottom: '3rem' }}>Schedule a free 30-minute consultation with our senior property advisors. No obligations, no pressure — just clarity.</p>
        <a ref={btnRef} href="#contact" className="cta-anim" style={{ display: 'inline-block', background: '#C9A84C', color: '#0D0D0D', fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: 'clamp(0.95rem,1.2vw,1.05rem)', padding: '16px 36px', borderRadius: 9999, textDecoration: 'none', overflow: 'hidden', position: 'relative' }}
          onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(201,168,76,0.35)'; }}
          onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>Book A Free Consultation →</a>
        <p className="cta-anim" style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.78rem', color: 'rgba(214,207,196,0.7)', marginTop: '1.25rem' }}>📞 +91 98765 43210 &nbsp;·&nbsp; Available Mon–Sat, 9AM–7PM IST</p>
      </div>
      <style>{`@media(max-width:639px){ section[aria-label="CTA Banner"] { min-height:560px !important; } }`}</style>
    </section>
  );
}

function Contact() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".form-anim", { x: 20, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
      gsap.from(".info-anim", { x: -20, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', padding: '14px 18px', color: '#F7F4EE', fontFamily: 'DM Sans,sans-serif', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.3s, box-shadow 0.3s' };
  const labelStyle = { fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 500, fontSize: '0.8rem', color: 'rgba(214,207,196,0.8)', display: 'block', marginBottom: '0.5rem' };
  const onFocus = e => { e.target.style.borderColor = '#C9A84C'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.12)'; };
  const onBlur = e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; };
  const infos = [
    { icon: MapPin, label: "Office Address", val: "12, Prithviraj Road, Lutyens' Delhi, New Delhi — 110011" },
    { icon: PhoneCall, label: "Phone Number", val: "+91 98765 43210" },
    { icon: Mail, label: "Email Address", val: "hello@vayumlabs.com" },
    { icon: Clock, label: "Office Hours", val: "Monday – Saturday, 9:00 AM – 7:00 PM IST" }
  ];
  return (
    <section ref={ref} id="contact" aria-label="Contact" className="noise-texture" style={{ background: '#1C1C1E', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
      <div className="inner-content">
        <div style={{ marginBottom: '3.5rem' }}>
          <p style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#C9A84C', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Get In Touch</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: 'clamp(2rem,4vw,3.5rem)', color: '#F7F4EE', lineHeight: 1.1 }}>Let's Begin Your Journey.</h2>
        </div>
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start' }}>
          <div>
            {infos.map((inf, i) => (
              <div key={i} className="info-anim" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                <inf.icon size={20} color="#C9A84C" strokeWidth={1.5} style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <span style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '0.8rem', color: 'rgba(201,168,76,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.25rem' }}>{inf.label}</span>
                  <span style={{ fontFamily: 'DM Sans,sans-serif', fontSize: '0.95rem', color: '#D6CFC4' }}>{inf.val}</span>
                </div>
              </div>
            ))}
          </div>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[{ id: 'name', label: 'Full Name', type: 'text', ph: 'Your full name' }, { id: 'email', label: 'Email Address', type: 'email', ph: 'your@email.com' }, { id: 'phone', label: 'Phone Number', type: 'tel', ph: '+91 00000 00000' }].map(f => (
              <div key={f.id} className="form-anim" style={{ marginBottom: '1.25rem' }}>
                <label htmlFor={f.id} style={labelStyle}>{f.label}</label>
                <input id={f.id} type={f.type} placeholder={f.ph} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
              </div>
            ))}
            <div className="form-anim" style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="interest" style={labelStyle}>Property Interest</label>
              <select id="interest" style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23C9A84C' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }} onFocus={onFocus} onBlur={onBlur}>
                <option disabled selected style={{ color: '#0D0D0D' }}>Select interest…</option>
                <option style={{ color: '#0D0D0D' }}>Buying a Property</option><option style={{ color: '#0D0D0D' }}>Selling a Property</option><option style={{ color: '#0D0D0D' }}>Renting / Leasing</option><option style={{ color: '#0D0D0D' }}>Investment Advisory</option>
              </select>
            </div>
            <div className="form-anim" style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="budget" style={labelStyle}>Budget Range</label>
              <select id="budget" style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23C9A84C' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }} onFocus={onFocus} onBlur={onBlur}>
                <option disabled selected style={{ color: '#0D0D0D' }}>Select budget…</option>
                <option style={{ color: '#0D0D0D' }}>Under ₹50 Lakhs</option><option style={{ color: '#0D0D0D' }}>₹50L – ₹1 Crore</option><option style={{ color: '#0D0D0D' }}>₹1 Crore – ₹5 Crore</option><option style={{ color: '#0D0D0D' }}>Above ₹5 Crore</option>
              </select>
            </div>
            <div className="form-anim" style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="message" style={labelStyle}>Message</label>
              <textarea id="message" rows={4} placeholder="Tell us about your property requirements…" style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <button type="submit" className="form-anim" style={{ width: '100%', background: '#C9A84C', color: '#0D0D0D', fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '1rem', padding: 16, borderRadius: '0.75rem', border: 'none', cursor: 'pointer', transition: 'background 0.3s, transform 0.3s' }}
              onMouseOver={e => { e.target.style.background = '#b8943d'; e.target.style.transform = 'scale(1.02)'; }}
              onMouseOut={e => { e.target.style.background = '#C9A84C'; e.target.style.transform = 'scale(1)'; }}>Send Enquiry</button>
          </form>
        </div>
      </div>
      <style>{`@media(max-width:767px){ .contact-grid { grid-template-columns:1fr !important; gap:3rem !important; } }`}</style>
    </section>
  );
}

function Footer() {
  const dotRef = useRef(null);
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(dotRef.current, { opacity: 0.3, repeat: -1, yoyo: true, duration: 1.8, ease: "sine.inOut" });
    });
    return () => ctx.revert();
  }, []);
  const cols = {
    Company: ['About Us', 'Our Team', 'Careers', 'Press & Media'],
    Services: ['Buy a Property', 'Sell a Property', 'Rental Management', 'Portfolio Advisory'],
    Locations: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Disclaimer']
  };
  return (
    <footer aria-label="Footer" style={{ background: '#0D0D0D', borderRadius: '3rem 3rem 0 0', paddingTop: 80, paddingBottom: 40, paddingLeft: '5%', paddingRight: '5%', position: 'relative', borderTop: '1px solid rgba(201,168,76,0.12)' }}>
      <div className="inner-content" style={{ position: 'relative', zIndex: 1 }}>
        <div className="footer-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: '1.6rem', color: '#C9A84C' }}>Auralis</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span ref={dotRef} style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px rgba(34,197,94,0.6)', display: 'inline-block' }} />
            <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: 'rgba(214,207,196,0.6)' }}>All Systems Operational</span>
          </div>
        </div>
        <div className="footer-links" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem', marginBottom: '4rem' }}>
          {Object.entries(cols).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 600, fontSize: '0.8rem', color: '#C9A84C', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>{title}</h4>
              {links.map(l => <a key={l} href="#" style={{ display: 'block', fontFamily: 'DM Sans,sans-serif', fontSize: '0.875rem', color: 'rgba(214,207,196,0.65)', textDecoration: 'none', marginBottom: '0.65rem', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = '#F7F4EE'} onMouseOut={e => e.target.style.color = 'rgba(214,207,196,0.65)'}>{l}</a>)}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3.5rem' }}>
          {[Instagram, Linkedin, Twitter, Youtube].map((Icon, i) => (
            <a key={i} href="#" style={{ width: 42, height: 42, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(214,207,196,0.6)', textDecoration: 'none', transition: 'all 0.3s' }}
              onMouseOver={e => { e.currentTarget.style.borderColor = '#C9A84C'; e.currentTarget.style.color = '#C9A84C'; e.currentTarget.style.transform = 'scale(1.08)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(214,207,196,0.6)'; e.currentTarget.style.transform = 'scale(1)'; }}><Icon size={18} /></a>
          ))}
        </div>
        <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ fontFamily: 'DM Sans,sans-serif', fontSize: '0.8rem', color: 'rgba(214,207,196,0.45)' }}>© 2025 VayumLabs. All rights reserved.</p>
          <p style={{ fontFamily: 'Cormorant Garamond,serif', fontStyle: 'italic', fontSize: '0.9rem', color: 'rgba(201,168,76,0.5)' }}>Designed with intent. Built for legacy.</p>
        </div>
      </div>
      <style>{`@media(max-width:767px){ .footer-top { flex-direction:column !important; text-align:center !important; gap:1rem !important; } .footer-links { grid-template-columns:1fr !important; } .footer-bottom { flex-direction:column !important; text-align:center !important; } footer { padding-top:60px !important; padding-bottom:30px !important; padding-left:20px !important; padding-right:20px !important; } }`}</style>
    </footer>
  );
}

export default function App() {
  return (
    <main className="selection:bg-[#C9A84C] selection:text-[#0D0D0D]">
      <Navbar />
      <Hero />
      <SocialProof />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
