"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  MapPin, Instagram, Phone, Menu, X, Mail, Clock, ChevronDown, Leaf, Star,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────────── */
const NAV = [
  { label: "Filosofia", id: "filosofia" },
  { label: "Carta",     id: "carta"     },
  { label: "El Local",  id: "local"     },
  { label: "Contacte",  id: "contacte"  },
];

const DISHES = [
  {
    title: "Calamar Fregit i Ponzu",
    desc:  "Calamar fresc de la llotja de Palamós amb arrebossat lleuger i el toc cítric del ponzu.",
    img:   "/dish_calamar.png",
    cat:   "Mar",
    price: "€13",
    tag:   "Best Seller",
  },
  {
    title: "Croquetes de Pop Takoyaki",
    desc:  "Interior cremós amb trossets de pop, maionesa japonesa Kewpie i katsuobushi.",
    img:   "/dish_croquetes.png",
    cat:   "Compartir",
    price: "€11",
    tag:   "Signature",
  },
  {
    title: "Pa Bao — Cranc de Pell Tova",
    desc:  "Bao al vapor farcit de cranc cruixent, vegetals envinagrats i salsa secreta de la casa.",
    img:   "/dish_bao.png",
    cat:   "Bao",
    price: "€15",
    tag:   "Must Try",
  },
];

const MENU_CATS = [
  { title: "Compartir",     items: ["Edamame", "Calamar i ponzu", "Croquetes takoyaki", "Tuna tataki", "Gyozas de pollastre"] },
  { title: "Bao Buns",      items: ["Cranc de pell tova", "Porc a baixa cocció", "Llagostí cruixent", "Galtes de vedella"] },
  { title: "Sushi",         items: ["Nigiris selecció", "Futomaki i hosomaki", "Sashimi del dia", "Rolls especials"] },
  { title: "Ramen & Curry", items: ["Tonkotsu clàssic", "Ramen de marisc", "Katsu curry", "Yakisoba"] },
];

/* ─────────────────────────────────────────────────────────────
   REUSABLE: scroll-reveal wrapper
───────────────────────────────────────────────────────────── */
function Reveal({
  children,
  delay = 0,
  from = "bottom",
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  from?: "bottom" | "left" | "right" | "none";
  className?: string;
  style?: React.CSSProperties;
}) {
  const init = {
    bottom: { opacity: 0, y: 40  },
    left:   { opacity: 0, x: -50 },
    right:  { opacity: 0, x: 50  },
    none:   { opacity: 0         },
  }[from];

  return (
    <motion.div
      className={className}
      style={style}
      initial={init}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION LABEL
───────────────────────────────────────────────────────────── */
function Label({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px w-8 bg-[#2d7f46]" />
      <span className="text-[#2d7f46] text-xs font-semibold tracking-[.2em] uppercase">{text}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────────────────── */
export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("");

  /* scroll tracking */
  const { scrollY } = useScroll();
  const imgScale   = useTransform(scrollY, [0, 700], [1, 1.12]);
  const imgOpacity = useTransform(scrollY, [0, 550], [1, 0.2]);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    function onScroll() {
      setScrolled(window.scrollY > 50);
      let cur = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 130) cur = id;
      }
      setActive(cur);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* smooth-scroll helper */
  function goTo(id: string) {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }, 50);
  }

  /* ── render ── */
  return (
    <>
      {/* ═══════════════════════════════════════════════
          NAVBAR
      ═══════════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50"
        style={{
          backgroundColor: scrolled ? "rgba(254,252,248,.96)" : "transparent",
          backdropFilter:   scrolled ? "blur(14px)"            : "none",
          boxShadow:        scrolled ? "0 1px 20px rgba(0,0,0,.08)" : "none",
          transition:       "background-color .4s, backdrop-filter .4s, box-shadow .4s",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 xl:px-12 h-[76px] flex items-center justify-between">
          {/* logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              fontFamily:     "var(--font-dm-sans, system-ui), sans-serif",
              fontSize:       "1.4rem",
              fontWeight:     700,
              letterSpacing:  "-0.02em",
              color:          scrolled ? "#1a1a18" : "#ffffff",
              transition:     "color .4s",
              background:     "none",
              border:         "none",
              cursor:         "pointer",
              padding:        0,
            }}
          >
            LIANAS<span style={{ color: "#2d7f46" }}>.</span>
          </button>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => goTo(item.id)}
                  style={{
                    background:     "none",
                    border:         "none",
                    cursor:         "pointer",
                    padding:        "4px 0",
                    fontSize:       ".75rem",
                    fontWeight:     500,
                    letterSpacing:  ".15em",
                    textTransform:  "uppercase" as const,
                    color:          scrolled
                      ? (isActive ? "#2d7f46" : "#3a3a38")
                      : (isActive ? "#82c391" : "rgba(255,255,255,.85)"),
                    transition:     "color .3s",
                    position:       "relative" as const,
                  }}
                >
                  {item.label}
                  <span
                    style={{
                      display:         "block",
                      position:        "absolute",
                      bottom:          0,
                      left:            0,
                      height:          "2px",
                      background:      "#2d7f46",
                      width:           isActive ? "100%" : "0%",
                      borderRadius:    9999,
                      transition:      "width .3s",
                    }}
                  />
                </button>
              );
            })}

            <button
              onClick={() => goTo("contacte")}
              style={{
                background:    "#2d7f46",
                color:         "#fff",
                border:        "none",
                cursor:        "pointer",
                padding:       "10px 24px",
                fontSize:      ".75rem",
                fontWeight:    600,
                letterSpacing: ".12em",
                textTransform: "uppercase" as const,
                transition:    "background .2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.background = "#184f2a")}
              onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.background = "#2d7f46")}
            >
              Reservar Taula
            </button>
          </nav>

          {/* mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              background: "none",
              border:     "none",
              cursor:     "pointer",
              color:      scrolled ? "#1a1a18" : "#ffffff",
              transition: "color .4s",
            }}
            aria-label="Menú"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position:       "fixed",
              inset:          0,
              zIndex:         40,
              background:     "#0f2e1a",
              display:        "flex",
              flexDirection:  "column",
              alignItems:     "center",
              justifyContent: "center",
              gap:            "2rem",
            }}
          >
            {NAV.map((item, i) => (
              <motion.button
                key={item.id}
                onClick={() => goTo(item.id)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 + 0.1 }}
                style={{
                  background:    "none",
                  border:        "none",
                  cursor:        "pointer",
                  color:         "#fff",
                  fontSize:      "2.25rem",
                  fontWeight:    300,
                  letterSpacing: ".15em",
                  textTransform: "uppercase" as const,
                  transition:    "color .2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#4ea162")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
              >
                {item.label}
              </motion.button>
            ))}
            <motion.button
              onClick={() => goTo("contacte")}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
              style={{
                background:    "#2d7f46",
                color:         "#fff",
                border:        "none",
                cursor:        "pointer",
                padding:       "14px 40px",
                fontSize:      "1rem",
                fontWeight:    600,
                letterSpacing: ".12em",
                textTransform: "uppercase" as const,
                marginTop:     "1rem",
              }}
            >
              Reservar Taula
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════ */}
      <section
        style={{
          position:   "relative",
          height:     "100svh",
          minHeight:  "680px",
          overflow:   "hidden",
          display:    "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* parallax bg */}
        <motion.div style={{ scale: imgScale, opacity: imgOpacity, position: "absolute", inset: 0 }}>
          <Image src="/hero_dishes.png" alt="Plats de Lianas" fill priority style={{ objectFit: "cover" }} />
          {/* dark overlay */}
          <div style={{
            position:   "absolute",
            inset:      0,
            background: "linear-gradient(to bottom, rgba(10,31,15,.75) 0%, rgba(10,31,15,.45) 50%, rgba(10,31,15,.82) 100%)",
          }} />
          {/* fade to page bg at bottom */}
          <div style={{
            position:   "absolute",
            bottom:     0,
            left:       0,
            right:      0,
            height:     "160px",
            background: "linear-gradient(to top, #fefcf8, transparent)",
          }} />
        </motion.div>

        {/* content */}
        <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 1.5rem", maxWidth: "900px" }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: ".5rem",
              color: "#4ea162", fontSize: ".75rem", fontWeight: 600,
              letterSpacing: ".2em", textTransform: "uppercase", marginBottom: "1.5rem" }}
          >
            <Leaf size={14} />
            <span>Cuina d&apos;Autor · Palamós, Costa Brava</span>
            <Leaf size={14} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily:   "var(--font-cormorant, Georgia), serif",
              fontSize:     "clamp(4.5rem, 12vw, 10rem)",
              fontWeight:   700,
              lineHeight:   0.95,
              color:        "#ffffff",
              marginBottom: "1.5rem",
            }}
          >
            Lianas
            <span style={{ display: "block", fontStyle: "italic", fontWeight: 300, color: "#82c391" }}>
              Palamós
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            style={{ color: "rgba(255,255,255,.72)", fontSize: "1.15rem", lineHeight: 1.7,
              maxWidth: "520px", margin: "0 auto 2.5rem" }}
          >
            Cuina mediterrània i sabors asiàtics que es fusionen en cada plat.
            L&apos;experiència{" "}
            <em style={{ fontFamily: "var(--font-cormorant, Georgia), serif", fontStyle: "italic",
              color: "#82c391", fontSize: "1.2em" }}>
              umami
            </em>{" "}
            de la Costa Brava.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}
          >
            <button
              onClick={() => goTo("contacte")}
              style={{ background: "#2d7f46", color: "#fff", border: "none", cursor: "pointer",
                padding: "14px 36px", fontSize: ".8rem", fontWeight: 600,
                letterSpacing: ".12em", textTransform: "uppercase" as const }}
            >
              Reservar Taula
            </button>
            <button
              onClick={() => goTo("carta")}
              style={{ background: "transparent", color: "#fff",
                border: "1px solid rgba(255,255,255,.45)", cursor: "pointer",
                padding: "14px 36px", fontSize: ".8rem", fontWeight: 600,
                letterSpacing: ".12em", textTransform: "uppercase" as const }}
            >
              Veure la Carta
            </button>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: ".4rem",
            color: "rgba(255,255,255,.4)", fontSize: ".65rem", letterSpacing: ".18em",
            textTransform: "uppercase", zIndex: 10 }}
        >
          <span>Descobreix</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════
          STATS STRIP
      ═══════════════════════════════════════════════ */}
      <section style={{ background: "#184f2a", padding: "3.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2rem" }}
          className="md:grid-cols-4"
        >
          {[
            { n: "2019",  l: "Any de fundació" },
            { n: "+500",  l: "Plats al mes"    },
            { n: "4.8★",  l: "Google Reviews"  },
            { n: "100%",  l: "Producte local"  },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.1} className="text-center">
              <p style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
                fontSize: "3rem", fontWeight: 700, color: "#fff", lineHeight: 1 }}>
                {s.n}
              </p>
              <p style={{ color: "#82c391", fontSize: ".72rem", fontWeight: 500,
                letterSpacing: ".18em", textTransform: "uppercase", marginTop: ".4rem" }}>
                {s.l}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FILOSOFIA
      ═══════════════════════════════════════════════ */}
      <section id="filosofia" style={{ padding: "7rem 1.5rem", background: "#fefcf8", overflow: "hidden" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">

          <Reveal from="right">
            <Label text="La nostra essència" />
            <h2 style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
              fontSize: "clamp(2.4rem, 5vw, 3.6rem)", fontWeight: 700,
              lineHeight: 1.1, marginBottom: "1.5rem", color: "#1a1a18" }}>
              On la Mediterrània
              <span style={{ display: "block", fontStyle: "italic", fontWeight: 300, color: "#2d7f46" }}>
                es troba amb l&apos;Orient
              </span>
            </h2>
            <p style={{ color: "#555", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "1rem" }}>
              Després de tres anys viatjant per Àsia, el nostre xef va recollir idees úniques
              per fusionar la cuina mediterrània amb la cultura oriental. A Lianas, cada plat
              és un pont entre el port de Palamós i els mercats d&apos;Orient.
            </p>
            <p style={{ color: "#555", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              Treballem amb producte de proximitat — peix fresc de la llotja de Palamós,
              verdures del Baix Empordà — i el transformem amb tècniques asiàtiques per crear
              sabors únics i inoblidables.
            </p>
            {[
              { icon: <Leaf size={16} />, text: "Producte local i sostenible" },
              { icon: <Star size={16} />, text: "Cuina d'autor amb ànima asiàtica" },
            ].map((item) => (
              <div key={item.text} style={{ display: "flex", alignItems: "center",
                gap: "1rem", marginBottom: ".8rem" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#d8eedd",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#2d7f46", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <span style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
                  fontStyle: "italic", fontSize: "1.2rem", color: "#3a3a38" }}>
                  {item.text}
                </span>
              </div>
            ))}
          </Reveal>

          <Reveal from="left" delay={0.15}>
            <div style={{ position: "relative", height: "580px", borderRadius: 2, overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0,0,0,.15)" }}>
              <Image src="/restaurant_interior.png" alt="Interior de Lianas" fill style={{ objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(15,46,26,.45), transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", right: "1.5rem",
                background: "rgba(254,252,248,.96)", backdropFilter: "blur(8px)",
                padding: "1.2rem 1.5rem", boxShadow: "0 4px 20px rgba(0,0,0,.1)" }}>
                <p style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
                  fontStyle: "italic", fontSize: "1.15rem", color: "#1a1a18", marginBottom: ".3rem" }}>
                  &ldquo;Un viatge cap a l&apos;umami&rdquo;
                </p>
                <p style={{ color: "#2d7f46", fontSize: ".7rem", fontWeight: 600,
                  letterSpacing: ".18em", textTransform: "uppercase" }}>
                  — El nostre xef
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CARTA
      ═══════════════════════════════════════════════ */}
      <section id="carta" style={{ padding: "7rem 1.5rem", background: "#f0f7f1" }}>
        <div className="max-w-7xl mx-auto">

          {/* header */}
          <Reveal className="text-center" style={{ marginBottom: "4rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
              gap: ".75rem", marginBottom: "1rem" }}>
              <div style={{ height: 1, width: 32, background: "#2d7f46" }} />
              <span style={{ color: "#2d7f46", fontSize: ".7rem", fontWeight: 600,
                letterSpacing: ".2em", textTransform: "uppercase" }}>
                Els Nostres Plats
              </span>
              <div style={{ height: 1, width: 32, background: "#2d7f46" }} />
            </div>
            <h2 style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
              fontSize: "clamp(2.4rem, 5vw, 3.4rem)", fontWeight: 700,
              color: "#1a1a18", marginBottom: "1rem" }}>
              Els Top Vendes
            </h2>
            <p style={{ color: "#555", fontSize: "1.05rem", maxWidth: "540px", margin: "0 auto" }}>
              La fusió perfecta entre el mar de la Costa Brava i la tècnica japonesa.
            </p>
          </Reveal>

          {/* dishes */}
          <div className="grid md:grid-cols-3 gap-8" style={{ marginBottom: "5rem" }}>
            {DISHES.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  style={{ background: "#fff", overflow: "hidden",
                    boxShadow: "0 2px 16px rgba(0,0,0,.06)",
                    transition: "box-shadow .3s" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,.14)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(0,0,0,.06)")}
                >
                  <div style={{ position: "relative", height: "240px", overflow: "hidden" }}>
                    <Image src={d.img} alt={d.title} fill
                      style={{ objectFit: "cover", transition: "transform .6s" }}
                      className="group-hover:scale-105"
                    />
                    <div style={{ position: "absolute", inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,0,.38), transparent 60%)" }} />
                    <span style={{ position: "absolute", top: "1rem", left: "1rem",
                      background: "#2d7f46", color: "#fff", fontSize: ".65rem",
                      fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase",
                      padding: "4px 10px" }}>
                      {d.cat}
                    </span>
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <h3 style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
                      fontSize: "1.4rem", fontWeight: 700, color: "#1a1a18",
                      marginBottom: ".5rem", transition: "color .2s" }}>
                      {d.title}
                    </h3>
                    <p style={{ color: "#666", fontSize: ".9rem", lineHeight: 1.65,
                      marginBottom: "1.2rem" }}>
                      {d.desc}
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
                        fontSize: "1.3rem", fontWeight: 600, color: "#2d7f46" }}>
                        {d.price}
                      </span>
                      <span style={{ color: "#4ea162", fontSize: ".65rem", fontWeight: 600,
                        letterSpacing: ".14em", textTransform: "uppercase" }}>
                        {d.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* menu categories */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ marginBottom: "5rem" }}>
            {MENU_CATS.map((cat, i) => (
              <Reveal key={cat.title} delay={i * 0.08}>
                <div style={{ background: "#fff", padding: "1.5rem",
                  borderLeft: "4px solid #2d7f46" }}>
                  <h4 style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
                    fontSize: "1.25rem", fontWeight: 700, color: "#1a1a18",
                    marginBottom: "1rem" }}>
                    {cat.title}
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {cat.items.map((item) => (
                      <li key={item} style={{ display: "flex", alignItems: "center",
                        gap: ".6rem", color: "#666", fontSize: ".9rem",
                        marginBottom: ".5rem" }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%",
                          background: "#4ea162", flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          {/* dessert */}
          <Reveal delay={0.1}>
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 2 }}>
              {/* background image */}
              <div style={{ position: "relative", height: "420px" }}>
                <Image
                  src="/mochis_dessert.png"
                  alt="Mochis gelats de Lianas"
                  fill
                  style={{ objectFit: "cover" }}
                />
                {/* dark overlay */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(8,15,10,.92) 0%, rgba(8,15,10,.55) 60%, rgba(8,15,10,.3) 100%)",
                }} />
              </div>

              {/* centered text on top of image */}
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "flex-end",
                padding: "3rem 2rem", textAlign: "center",
              }}>
                <div style={{
                  width: 40, height: 1, background: "#4ea162", marginBottom: "1.5rem",
                }} />
                <p style={{
                  fontFamily: "var(--font-cormorant, Georgia), serif",
                  fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)",
                  fontStyle: "italic", fontWeight: 400,
                  color: "#fff", lineHeight: 1.5,
                  maxWidth: "640px", marginBottom: "1.2rem",
                }}>
                  &ldquo;I per tancar: Mochis gelats de xocolata, mango i gerds fets a casa.&rdquo;
                </p>
                <p style={{
                  color: "#4ea162", fontSize: ".7rem", fontWeight: 600,
                  letterSpacing: ".2em", textTransform: "uppercase",
                }}>
                  — Postres de la casa
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          EL LOCAL
      ═══════════════════════════════════════════════ */}
      <section id="local" style={{ padding: "7rem 1.5rem", background: "#fefcf8" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* image mosaic */}
          <Reveal from="right">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "1rem" }}>
              <div style={{ position: "relative", height: "260px", gridColumn: "1 / -1",
                overflow: "hidden", borderRadius: 2 }}>
                <Image src="/restaurant_interior.png" alt="Interior" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ position: "relative", height: "180px", overflow: "hidden", borderRadius: 2 }}>
                <Image src="/dish_calamar.png" alt="Calamar" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ position: "relative", height: "180px", overflow: "hidden", borderRadius: 2 }}>
                <Image src="/dish_bao.png" alt="Pa Bao" fill style={{ objectFit: "cover" }} />
              </div>
            </div>
          </Reveal>

          {/* text */}
          <Reveal from="left" delay={0.15}>
            <Label text="El nostre espai" />
            <h2 style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
              fontSize: "clamp(2.4rem, 5vw, 3.6rem)", fontWeight: 700,
              lineHeight: 1.1, marginBottom: "1.5rem", color: "#1a1a18" }}>
              Un espai càlid
              <span style={{ display: "block", fontStyle: "italic", fontWeight: 300, color: "#2d7f46" }}>
                i acollidor
              </span>
            </h2>
            <p style={{ color: "#555", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "1rem" }}>
              Un local íntim on la fusta natural, les plantes i la llum càlida creen
              l&apos;ambient perfecte per gaudir d&apos;una experiència gastronòmica única.
            </p>
            <p style={{ color: "#555", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              Acceptem gossos i disposem de terrassa exterior. La capacitat és limitada —
              recomanem reservar amb antelació.
            </p>

            {[
              { icon: <Clock size={16} />, text: "Dimarts–Diumenge: 13:00–15:30 · 20:00–23:00" },
              { icon: <MapPin size={16} />, text: "Avinguda Catalunya, 31 · Palamós, Girona" },
              { icon: <Leaf   size={16} />, text: "Terrassa · Gossos benvinguts" },
            ].map((row) => (
              <div key={row.text} style={{ display: "flex", alignItems: "flex-start",
                gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%",
                  background: "#d8eedd", display: "flex", alignItems: "center",
                  justifyContent: "center", color: "#2d7f46", flexShrink: 0 }}>
                  {row.icon}
                </div>
                <span style={{ color: "#3a3a38", lineHeight: 1.6, paddingTop: "6px" }}>
                  {row.text}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════════════ */}
      <section style={{ position: "relative", padding: "7rem 1.5rem",
        background: "#0f2e1a", overflow: "hidden", textAlign: "center" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "400px", height: "400px",
          background: "radial-gradient(circle, rgba(45,127,70,.3), transparent 70%)",
          transform: "translate(30%, -30%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: "300px", height: "300px",
          background: "radial-gradient(circle, rgba(78,161,98,.2), transparent 70%)",
          transform: "translate(-30%, 30%)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "760px", margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
              gap: ".75rem", marginBottom: "1.5rem" }}>
              <div style={{ height: 1, width: 32, background: "#4ea162" }} />
              <span style={{ color: "#4ea162", fontSize: ".7rem", fontWeight: 600,
                letterSpacing: ".2em", textTransform: "uppercase" }}>
                L&apos;Experiència Lianas
              </span>
              <div style={{ height: 1, width: 32, background: "#4ea162" }} />
            </div>

            <h2 style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
              fontSize: "clamp(3rem, 8vw, 5.5rem)", fontWeight: 700,
              color: "#fff", lineHeight: 1.05, marginBottom: "1.5rem" }}>
              Viu l&apos;experiència{" "}
              <span style={{ fontStyle: "italic", color: "#82c391" }}>Lianas</span>
            </h2>

            <p style={{ color: "rgba(255,255,255,.6)", fontSize: "1.1rem",
              lineHeight: 1.75, marginBottom: "2.5rem" }}>
              Ens apropem al client per oferir un servei pròxim i càlid.
              Reserva la teva taula i descobreix per què som el restaurant
              umami de referència de la Costa Brava.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
              <a href="tel:+34600396692"
                style={{ display: "flex", alignItems: "center", gap: ".5rem",
                  background: "#2d7f46", color: "#fff", textDecoration: "none",
                  padding: "14px 32px", fontSize: ".8rem", fontWeight: 600,
                  letterSpacing: ".12em", textTransform: "uppercase" }}>
                <Phone size={16} />
                +34 600 396 692
              </a>
              <a href="mailto:lianaspalamos@gmail.com"
                style={{ display: "flex", alignItems: "center", gap: ".5rem",
                  background: "transparent", color: "#fff", textDecoration: "none",
                  padding: "14px 32px", fontSize: ".8rem", fontWeight: 600,
                  letterSpacing: ".12em", textTransform: "uppercase",
                  border: "1px solid rgba(255,255,255,.3)" }}>
                <Mail size={16} />
                Escriu-nos
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════ */}
      <footer id="contacte" style={{ background: "#080f0a", color: "#a8c4b0", padding: "4.5rem 1.5rem" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12"
            style={{ paddingBottom: "3rem", borderBottom: "1px solid rgba(255,255,255,.1)", marginBottom: "2rem" }}>

            {/* brand */}
            <div>
              <p style={{ fontWeight: 700, fontSize: "1.4rem", color: "#fff",
                letterSpacing: "-.02em", marginBottom: ".75rem" }}>
                LIANAS<span style={{ color: "#4ea162" }}>.</span>
              </p>
              <p style={{ color: "#7a9e87", fontSize: ".9rem", lineHeight: 1.7,
                maxWidth: "260px", marginBottom: "1.25rem" }}>
                Restaurant de cuina d&apos;autor mediterrànea-asiàtica al cor de Palamós.
              </p>
              <a href="https://instagram.com/lianaspalamos" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: ".5rem",
                  color: "#4ea162", textDecoration: "none", fontSize: ".9rem", fontWeight: 500 }}>
                <Instagram size={16} />
                @lianaspalamos
              </a>
            </div>

            {/* horaris */}
            <div>
              <h4 style={{ color: "#fff", fontSize: ".7rem", fontWeight: 600,
                letterSpacing: ".18em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                Horaris
              </h4>
              {[
                ["Dimarts – Diumenge", "13:00 – 15:30"],
                ["Dimarts – Diumenge", "20:00 – 23:00"],
              ].map(([day, time]) => (
                <div key={time} style={{ display: "flex", justifyContent: "space-between",
                  fontSize: ".9rem", marginBottom: ".6rem", gap: "1rem" }}>
                  <span>{day}</span>
                  <span style={{ color: "#fff", whiteSpace: "nowrap" }}>{time}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between",
                fontSize: ".9rem", gap: "1rem" }}>
                <span>Dilluns</span>
                <span style={{ color: "#e05252" }}>Tancat</span>
              </div>
            </div>

            {/* contacte */}
            <div>
              <h4 style={{ color: "#fff", fontSize: ".7rem", fontWeight: 600,
                letterSpacing: ".18em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                Contacte
              </h4>
              {[
                { href: "https://maps.google.com/?q=Avinguda+Catalunya+31+Palamós",
                  icon: <MapPin size={15} />, text: "Avinguda Catalunya, 31\n17230 Palamós, Girona" },
                { href: "tel:+34600396692",
                  icon: <Phone size={15} />, text: "+34 600 396 692" },
                { href: "mailto:lianaspalamos@gmail.com",
                  icon: <Mail size={15} />, text: "lianaspalamos@gmail.com" },
              ].map((row) => (
                <a key={row.href} href={row.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "flex-start", gap: ".75rem",
                    color: "#a8c4b0", textDecoration: "none", fontSize: ".9rem",
                    marginBottom: ".9rem", transition: "color .2s", lineHeight: 1.5 }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#a8c4b0")}
                >
                  <span style={{ color: "#4ea162", marginTop: "2px", flexShrink: 0 }}>{row.icon}</span>
                  <span style={{ whiteSpace: "pre-line" }}>{row.text}</span>
                </a>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between",
            alignItems: "center", gap: "1rem" }}>
            <p style={{ fontSize: ".8rem", color: "#4a6a55" }}>
              © 2025 Lianas Palamós. Tots els drets reservats.
            </p>
            <p style={{ fontFamily: "var(--font-cormorant, Georgia), serif",
              fontStyle: "italic", fontSize: ".95rem", color: "#4ea162" }}>
              L&apos;experiència umami de la Costa Brava
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
