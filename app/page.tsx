"use client";

import { useState, useEffect } from "react";

const TEAM = [
  {
    name: "Ellie",
    title: "Co-Owner · Lashes & Gentlemen's Cuts",
    years: "13+ years",
    bio: "With over 13 years of experience in luxury lash services and precision haircuts, Ellie brings artistry and attention to every appointment. Her goal is simple: helping you look and feel your best with personalized care tailored to you.",
    tags: ["Luxury Lashes", "Precision Cuts", "Classic & Volume"],
    photo: "/team-01.jpg",
    objectPosition: "38% 8%",
  },
  {
    name: "Ryleigh",
    title: "Co-Owner · Lash Artist & Esthetician",
    years: "2+ years",
    bio: "A licensed esthetician and dedicated lash artist, Ryleigh's passion is creating custom lash looks that make every client feel their absolute best. She loves building relationships and bringing out your natural beauty.",
    tags: ["Classic Lashes", "Hybrid & Volume", "Esthetics"],
    photo: "/team-02.jpg",
    objectPosition: "center top",
  },
  {
    name: "Mariah",
    title: "Nail Artist",
    years: "4+ years",
    bio: "Mariah is passionate about creating beautiful nails while delivering an experience that goes beyond the bare minimum. Quality, attention to detail, and genuine client care are at the heart of every appointment.",
    tags: ["Manicures", "Nail Art", "Pedicures"],
    photo: "/team-04.jpg",
    objectPosition: "center top",
  },
  {
    name: "Abisha",
    title: "Physical Therapist",
    years: "Evidence-based care",
    bio: "Abisha is dedicated to helping clients move better, feel stronger, and live with less pain through personalized, evidence-based care. Every session is tailored to your individual goals for long-term results.",
    tags: ["Movement & Recovery", "Manual Therapy", "Personalized Plans"],
    photo: "/team-03.jpg",
    objectPosition: "center center",
  },
];

const SERVICES = [
  {
    category: "Lash Services",
    icon: "✦",
    items: ["Classic Sets", "Hybrid Sets", "Volume & Mega Volume", "Lash Fills", "Lash Lifts"],
  },
  {
    category: "Nails",
    icon: "◈",
    items: ["Gel Manicures", "Acrylic Sets", "Nail Art", "Pedicures", "Nail Fills"],
  },
  {
    category: "Hair",
    icon: "✦",
    items: ["Gentlemen's Cuts", "Precision Fades", "Style Consultation"],
  },
  {
    category: "Wellness",
    icon: "⬡",
    items: ["Physical Therapy", "Movement Assessment", "Recovery Sessions", "Personalized Plans"],
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ fontFamily: "var(--font-jost), sans-serif" }}
    >
      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F3]/95 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="#top" className="flex flex-col leading-none">
            <span
              className="text-[20px] font-light tracking-[0.2em] text-[#1E1710] uppercase"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Velour
            </span>
            <span className="text-[8px] tracking-[0.35em] text-[#B8956A] uppercase font-medium mt-[-2px]">
              Studio
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Team", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[11px] tracking-[0.2em] uppercase text-[#7A6451] hover:text-[#1E1710] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#team"
            className="hidden md:block text-[10px] tracking-[0.25em] uppercase font-medium px-5 py-2.5 border border-[#B8956A] text-[#B8956A] hover:bg-[#B8956A] hover:text-white transition-all duration-300"
          >
            Book Now
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -mr-1 text-[#1E1710]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`w-5 h-px bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-[3px]" : "mb-1.5"}`} />
            <div className={`w-5 h-px bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : "mb-1.5"}`} />
            <div className={`w-5 h-px bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#FAF7F3]/98 backdrop-blur-sm border-t border-[#F0E8DE] px-5 py-6 flex flex-col gap-5">
            {["About", "Team", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[12px] tracking-[0.25em] uppercase text-[#7A6451] active:text-[#1E1710]"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="#team"
              className="text-[11px] tracking-[0.25em] uppercase font-medium px-5 py-3 border border-[#B8956A] text-[#B8956A] text-center mt-1"
              onClick={() => setMenuOpen(false)}
            >
              Book Now
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="top"
        className="relative min-h-[100svh] flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 md:pt-0 md:pb-0"
        style={{ background: "linear-gradient(160deg, #FAF7F3 0%, #F0E8DE 100%)" }}
      >
        {/* Decorative background text */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="text-[22vw] md:text-[18vw] font-light text-[#F0E8DE] tracking-widest"
            style={{ fontFamily: "var(--font-cormorant), serif", opacity: 0.6 }}
          >
            VELOUR
          </span>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8956A] font-medium mb-5">
            Leander, Texas · Salon Suites
          </p>
          <h1
            className="text-5xl sm:text-6xl md:text-8xl font-light text-[#1E1710] leading-none mb-2"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Velour
          </h1>
          <h2
            className="text-5xl sm:text-6xl md:text-8xl font-light text-[#1E1710] leading-none mb-7"
            style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}
          >
            Studio
          </h2>

          {/* Gold divider */}
          <div className="flex items-center justify-center gap-3 mb-7">
            <div className="w-10 h-px bg-[#B8956A]" />
            <span className="text-[#B8956A] text-xs">✦</span>
            <div className="w-10 h-px bg-[#B8956A]" />
          </div>

          <p
            className="text-[#7A6451] text-base sm:text-lg md:text-xl font-light leading-relaxed mb-9 max-w-sm mx-auto"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            A luxury beauty collective dedicated to lashes, nails, precision cuts, and wellness — all under one roof.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#team"
              className="px-7 py-3.5 bg-[#1E1710] text-[#FAF7F3] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#B8956A] transition-colors duration-300"
            >
              Book an Appointment
            </a>
            <a
              href="#about"
              className="px-7 py-3.5 border border-[#7A6451] text-[#7A6451] text-[10px] tracking-[0.3em] uppercase font-medium hover:border-[#1E1710] hover:text-[#1E1710] transition-colors duration-300"
            >
              Meet the Team
            </a>
          </div>
        </div>

      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-16 md:py-24 px-5 md:px-6 bg-[#FAF7F3]">
        <div className="max-w-5xl mx-auto">
          {/* Text */}
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8956A] font-medium mb-4">
              Our Story
            </p>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1E1710] leading-tight mb-5"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Where beauty{" "}
              <span style={{ fontStyle: "italic" }}>meets intention</span>
            </h2>
            <div className="w-8 h-px bg-[#B8956A] mb-5" />
            <p className="text-[#7A6451] leading-relaxed text-sm mb-4">
              Velour Studio is a luxury beauty collective nestled in the heart of Leander, Texas — a curated space where passionate professionals come together under one roof.
            </p>
            <p className="text-[#7A6451] leading-relaxed text-sm mb-4">
              We specialize in beauty, wellness, and self-care services designed to make every client feel valued and cared for. From the moment you walk in, our commitment is to deliver exceptional experiences with the personal touch of a boutique studio.
            </p>
            <p className="text-[#7A6451] leading-relaxed text-sm">
              Founded by two co-owners who believe that high-quality services should feel effortless, Velour is more than a salon — it&apos;s your space to exhale.
            </p>
          </div>

          {/* Full-width group photo */}
          <div className="w-full overflow-hidden mb-14 md:mb-20" style={{ aspectRatio: "3/2" }}>
            <img
              src="/team-group.jpg"
              alt="The Velour Studio team"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Stats row */}
          <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 border-t border-[#F0E8DE] pt-10 md:pt-12">
            {[
              { num: "4", label: "Expert Practitioners" },
              { num: "19+", label: "Years Combined Experience" },
              { num: "4", label: "Service Categories" },
              { num: "1", label: "Welcoming Studio" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-4xl font-light text-[#1E1710] mb-1"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  {stat.num}
                </div>
                <div className="text-[10px] tracking-[0.15em] uppercase text-[#9E8E80]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" className="py-16 md:py-24 px-5 md:px-6 bg-[#F0E8DE]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8956A] font-medium mb-4">
              The Collective
            </p>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1E1710]"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Meet your artists
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 md:gap-8">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-[#FAF7F3] group hover:shadow-lg transition-shadow duration-500"
              >
                <div className="flex">
                  <div className="w-24 sm:w-32 md:w-40 flex-shrink-0 overflow-hidden self-stretch">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: member.objectPosition }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-start justify-between mb-1">
                        <h3
                          className="text-2xl font-light text-[#1E1710]"
                          style={{ fontFamily: "var(--font-cormorant), serif" }}
                        >
                          {member.name}
                        </h3>
                        <span className="text-[9px] tracking-[0.2em] uppercase text-[#B8956A] mt-1 ml-2 flex-shrink-0">
                          {member.years}
                        </span>
                      </div>
                      <p className="text-[10px] tracking-[0.15em] uppercase text-[#9E8E80] mb-3">
                        {member.title}
                      </p>
                      <p className="text-[#7A6451] text-sm leading-relaxed mb-4">
                        {member.bio}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {member.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] tracking-[0.12em] uppercase px-2 py-1 border border-[#D4B89A] text-[#9E8E80]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <a
                      href="#"
                      className="text-[10px] tracking-[0.25em] uppercase font-medium text-[#B8956A] hover:text-[#1E1710] transition-colors flex items-center gap-2"
                    >
                      Book with {member.name}
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-16 md:py-24 px-5 md:px-6 bg-[#FAF7F3]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8956A] font-medium mb-4">
              What We Offer
            </p>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-light text-[#1E1710] mb-4"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Our services
            </h2>
            <p className="text-sm text-[#9E8E80] max-w-sm mx-auto">
              Every service is tailored to you — book with any of our specialists for a personalized experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-0 border border-[#F0E8DE]">
            {SERVICES.map((svc, i) => (
              <div
                key={svc.category}
                className={`p-7 md:p-10 border-b border-[#F0E8DE] ${
                  i % 2 === 0 ? "md:border-r" : ""
                } last:border-b-0 hover:bg-[#F0E8DE]/50 transition-colors duration-300`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[#B8956A] text-lg">{svc.icon}</span>
                  <h3
                    className="text-2xl font-light text-[#1E1710]"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {svc.category}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#7A6451]">
                      <span className="w-1 h-1 rounded-full bg-[#D4B89A] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 md:mt-12">
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E8E80] mb-5">
              Pricing varies by service · Book directly with each artist
            </p>
            <a
              href="#team"
              className="inline-block px-8 py-3.5 bg-[#1E1710] text-[#FAF7F3] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#B8956A] transition-colors duration-300"
            >
              Book Your Service
            </a>
          </div>
        </div>
      </section>

      {/* ── QUOTE STRIP ── */}
      <section
        className="py-14 md:py-16 px-6"
        style={{ background: "linear-gradient(135deg, #1E1710 0%, #2A2118 100%)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-2xl md:text-3xl lg:text-4xl font-light text-[#FAF7F3] mb-4 leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant), serif", fontStyle: "italic" }}
          >
            &ldquo;Exceptional experiences, high-quality services, and a welcoming atmosphere where every client feels valued.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="w-8 h-px bg-[#B8956A]" />
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#B8956A] font-medium">
              Velour Studio
            </span>
            <div className="w-8 h-px bg-[#B8956A]" />
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-16 md:py-24 px-5 md:px-6 bg-[#F0E8DE]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#B8956A] font-medium mb-4">
                Find Us
              </p>
              <h2
                className="text-4xl md:text-5xl font-light text-[#1E1710] mb-5"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Come visit{" "}
                <span style={{ fontStyle: "italic" }}>the studio</span>
              </h2>
              <div className="w-8 h-px bg-[#B8956A] mb-7" />

              <div className="space-y-6">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E8E80] mb-1">
                    Location
                  </p>
                  <p className="text-[#1E1710] text-sm">Leander, Texas</p>
                  <p className="text-[#7A6451] text-sm">Salon Suites</p>
                </div>

                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E8E80] mb-1">
                    Booking
                  </p>
                  <p className="text-[#7A6451] text-sm">
                    Book directly with each artist via the links above, or reach out on Instagram.
                  </p>
                </div>

                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E8E80] mb-2">
                    Connect
                  </p>
                  <a
                    href="https://www.instagram.com/velourstudioaesthetics/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#7A6451] hover:text-[#1E1710] transition-colors"
                  >
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                    </svg>
                    @velourstudioaesthetics
                  </a>
                </div>
              </div>
            </div>

            {/* CTA card */}
            <div
              className="p-8 md:p-10 text-center"
              style={{ background: "linear-gradient(135deg, #D4B89A 0%, #B8956A 100%)" }}
            >
              <span
                className="text-5xl font-light text-white/90 block mb-4"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Ready?
              </span>
              <p className="text-white/80 text-sm mb-7 leading-relaxed">
                Your next appointment starts here. Choose your artist and book a time that works for you.
              </p>
              <a
                href="#team"
                className="inline-block px-8 py-3.5 bg-[#1E1710] text-[#FAF7F3] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-white hover:text-[#1E1710] transition-colors duration-300"
              >
                Browse the Team
              </a>
              <div className="mt-7 pt-7 border-t border-white/20">
                <p className="text-[9px] tracking-[0.3em] uppercase text-white/60 mb-2">
                  Follow us for inspo
                </p>
                <a
                  href="https://www.instagram.com/velourstudioaesthetics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] tracking-[0.2em] uppercase text-white/80 hover:text-white transition-colors"
                >
                  Instagram →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-5 md:px-6 bg-[#1E1710]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start leading-none">
            <span
              className="text-[18px] font-light tracking-[0.2em] text-[#FAF7F3] uppercase"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Velour
            </span>
            <span className="text-[8px] tracking-[0.35em] text-[#B8956A] uppercase font-medium">
              Studio
            </span>
          </div>

          <p className="text-[9px] tracking-[0.2em] uppercase text-[#7A6451] text-center">
            Leander, TX · Luxury Beauty Collective
          </p>

          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/velourstudioaesthetics/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] tracking-[0.2em] uppercase text-[#7A6451] hover:text-[#B8956A] transition-colors"
            >
              Instagram
            </a>
            <a
              href="#team"
              className="text-[9px] tracking-[0.2em] uppercase text-[#7A6451] hover:text-[#B8956A] transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
