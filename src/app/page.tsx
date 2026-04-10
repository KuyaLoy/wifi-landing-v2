"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebookF, FaInstagram, FaYoutube, FaSpotify } from "react-icons/fa";

// ═══════════════════════════════════════════════
//  TYPES
// ═══════════════════════════════════════════════
type View = "envelope" | "letter" | "prayer" | "gospel" | "bible";

// ═══════════════════════════════════════════════
//  PARTICLES (client-only, no hydration issues)
// ═══════════════════════════════════════════════
function Particles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dots = useMemo(
    () => mounted ? Array.from({ length: 35 }, (_, i) => ({
      id: i, x: Math.random() * 100, s: 0.6 + Math.random() * 2,
      d: 13 + Math.random() * 17, dl: Math.random() * 11,
      c: i % 4 === 0 ? "rgba(212,168,67,0.35)" : i % 4 === 1 ? "rgba(23,182,197,0.25)" : "rgba(255,255,255,0.08)",
    })) : [],
    [mounted]
  );
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: "min(1100px,140vw)", height: "min(900px,110vh)",
          background: "radial-gradient(ellipse,rgba(23,182,197,0.03) 0%,transparent 60%)",
          animation: "pulse 12s ease-in-out infinite" }} />
      {dots.map(p => (
        <div key={p.id} className="absolute rounded-full" style={{
          left: `${p.x}%`, bottom: -4, width: p.s, height: p.s, background: p.c,
          animation: `drift ${p.d}s ${p.dl}s linear infinite`,
        }} />
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════
//  SOCIALS BAR
// ═══════════════════════════════════════════════
const socials = [
  { href: "https://www.facebook.com/wifiwhin", I: FaFacebookF },
  { href: "https://www.instagram.com/wifiwhin/", I: FaInstagram },
  { href: "https://www.youtube.com/@WIFIWorldHarvestInternational", I: FaYoutube },
  { href: "https://open.spotify.com/show/4wAq1Rl1LkvlozX7VHAXNF", I: FaSpotify },
];
function Socials() {
  return (
    <div className="flex gap-4">
      {socials.map(({ href, I }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer"
          className="text-white/20 hover:text-teal transition-colors text-sm"><I /></a>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════
//  TRANSITION VARIANTS
// ═══════════════════════════════════════════════
const pageVariants = {
  initial: { opacity: 0, scale: 0.96, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, scale: 0.97, y: -15, transition: { duration: 0.4, ease: "easeIn" as const } },
};

// ═══════════════════════════════════════════════
//  VIEW: INTRO — Sealed letter unfolds
// ═══════════════════════════════════════════════
function EnvelopeView({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0); // 0=enter 1=ready 2=opening 3=burst

  useEffect(() => { const t = setTimeout(() => setPhase(1), 1000); return () => clearTimeout(t); }, []);

  const go = useCallback(() => {
    if (phase !== 1) return;
    setPhase(2);
    setTimeout(() => setPhase(3), 1200);
    setTimeout(onOpen, 2200);
  }, [phase, onOpen]);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20 px-6"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeIn" as const }}
    >
      {/* Light burst on open */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "min(800px,150vw)", height: "min(800px,150vh)",
          background: "radial-gradient(circle, rgba(212,168,67,0.12) 0%, rgba(23,182,197,0.05) 30%, transparent 60%)",
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={phase >= 2 ? { scale: 2.5, opacity: [0, 0.8, 0] } : { scale: 0.8, opacity: 0.3 }}
        transition={phase >= 2 ? { duration: 1.5, ease: "easeOut" } : { duration: 3, repeat: Infinity, repeatType: "reverse" as const }}
      />

      {/* Sealed invitation card */}
      <motion.div
        className="relative cursor-pointer select-none w-full"
        style={{ maxWidth: 380 }}
        onClick={go}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* The card itself */}
        <motion.div
          className="parchment rounded-2xl overflow-hidden relative"
          style={{
            boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(212,168,67,0.05)",
          }}
          animate={phase >= 2 ? { scaleY: 0, opacity: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 1, 1] as const, delay: 0.3 }}
        >
          {/* Gold border top */}
          <div className="h-1.5" style={{ background: "linear-gradient(90deg, #b08a2e, #d4a843, #e8c96e, #d4a843, #b08a2e)" }} />

          {/* Content */}
          <div className="px-8 py-10 sm:px-10 sm:py-12 flex flex-col items-center text-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, duration: 0.6, type: "spring", stiffness: 200 }}
            >
              <Image src="/assets/logo.png" alt="WIFI WHIN" width={64} height={64} className="rounded-full"
                style={{ boxShadow: "0 4px 20px rgba(23,182,197,0.15), 0 0 0 3px rgba(212,168,67,0.15)" }} />
            </motion.div>

            <motion.p
              className="mt-5 text-xs tracking-[0.2em] uppercase text-ink3/50"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              WIFI World Harvest International
            </motion.p>

            {/* Decorative divider */}
            <motion.div className="my-5 flex items-center gap-3 w-full max-w-[200px]"
              initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}>
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(212,168,67,0.3))" }} />
              <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
              <div className="flex-1 h-px" style={{ background: "linear-gradient(270deg,transparent,rgba(212,168,67,0.3))" }} />
            </motion.div>

            <motion.p
              className="text-2xl sm:text-3xl font-bold text-ink"
              style={{ fontFamily: "'Dancing Script', cursive" }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              You&apos;re Invited
            </motion.p>

            <motion.p
              className="mt-2 text-sm text-ink3/60 leading-relaxed"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.5 }}
            >
              A personal letter awaits you
            </motion.p>

            {/* Gold border bottom */}
            <motion.div className="mt-6 flex items-center gap-3 w-full max-w-[200px]"
              initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}>
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(212,168,67,0.2))" }} />
              <div className="flex-1 h-px" style={{ background: "linear-gradient(270deg,transparent,rgba(212,168,67,0.2))" }} />
            </motion.div>
          </div>

          {/* Gold border bottom */}
          <div className="h-1.5" style={{ background: "linear-gradient(90deg, #b08a2e, #d4a843, #e8c96e, #d4a843, #b08a2e)" }} />
        </motion.div>

        {/* CTA below card */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === 1 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full cursor-pointer"
            style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.15)" }}
            animate={{ boxShadow: ["0 0 0 0 rgba(212,168,67,0)", "0 0 0 8px rgba(212,168,67,0.06)", "0 0 0 0 rgba(212,168,67,0)"] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <span className="text-sm text-gold/70 font-medium tracking-wide">Open invitation</span>
            <motion.span
              className="text-gold/50"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >→</motion.span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════
//  VIEW: THE LETTER (full viewport, no scroll)
// ═══════════════════════════════════════════════
const LINES: { t: string; k: "h" | "b" | "e" }[] = [
  { t: "Hello!", k: "h" },
  { t: "We're glad you're here.", k: "b" },
  { t: "You might have been invited a couple of times and finally decided to say yes. Maybe you're just curious. Or searching.", k: "b" },
  { t: "We've been there.", k: "e" },
  { t: "But something made us stay.", k: "e" },
  { t: "When we realized how much Christ loves us. How He pursues us.", k: "b" },
  { t: "And this moment — you might think it's an accident.", k: "b" },
  { t: "God planned this.", k: "e" },
  { t: "He wants you to hear how much He loves you.", k: "e" },
];

function LetterView({ onNav }: { onNav: (v: View) => void }) {
  const [showBtns, setShowBtns] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShowBtns(true), 2600); return () => clearTimeout(t); }, []);

  return (
    <motion.div className="absolute inset-0 z-20 flex flex-col" variants={pageVariants} initial="initial" animate="animate" exit="exit">

      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <Image src="/assets/logo.png" alt="WIFI WHIN" width={32} height={32} className="rounded-full"
            style={{ filter: "drop-shadow(0 0 8px rgba(23,182,197,0.15))" }} />
          <div className="leading-tight hidden sm:block">
            <p className="text-xs font-medium text-white/75">WIFI World Harvest International</p>
            <p className="text-[9px] tracking-[0.12em] uppercase text-teal/35">Loving God &middot; Loving People &middot; Changing the world</p>
          </div>
        </div>
        <Socials />
      </div>

      {/* Open book — parchment card on dark bg */}
      <div className="flex-1 flex items-center justify-center px-2 sm:px-4 lg:px-5 pb-3 sm:pb-4 overflow-hidden">
        <div className="w-full max-w-6xl h-full max-h-[calc(100vh-60px)] flex flex-col lg:flex-row rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden"
          style={{ boxShadow: "0 30px 100px rgba(0,0,0,0.5), 0 0 60px rgba(212,168,67,0.03)" }}>

          {/* LEFT PAGE — Letter on parchment */}
          <div className="parchment flex-1 p-4 sm:p-6 lg:p-10 xl:p-12 overflow-y-auto relative">
            {/* Faint ruled lines */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.02]">
              {Array.from({ length: 35 }).map((_, i) => (
                <div key={i} className="w-full border-b border-ink" style={{ height: 28 }} />
              ))}
            </div>
            {/* Red margin line on desktop */}
            <div className="absolute top-0 bottom-0 left-10 w-px hidden lg:block pointer-events-none" style={{ background: "rgba(180,80,80,0.06)" }} />

            <div className="relative lg:pl-6">
              {LINES.map((line, i) => (
                <motion.p key={i}
                  className={
                    line.k === "h"
                      ? "text-2xl sm:text-3xl lg:text-5xl font-bold text-ink mb-2 sm:mb-3 lg:mb-4"
                      : line.k === "e"
                        ? "text-base sm:text-lg lg:text-2xl font-semibold text-ink mb-1.5 sm:mb-2 lg:mb-3"
                        : "text-xs sm:text-sm lg:text-base text-ink2 leading-[1.75] sm:leading-[1.8] mb-1.5 sm:mb-2 lg:mb-3"
                  }
                  style={{ fontFamily: line.k === "h" || line.k === "e" ? "'Dancing Script', cursive" : "'Playfair Display', Georgia, serif" }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.18, ease: "easeOut" }}>
                  {line.t}
                </motion.p>
              ))}
              <motion.div className="mt-4 sm:mt-6 pt-3 border-t border-ink/5"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.8 }}>
                <p className="text-base text-ink3" style={{ fontFamily: "'Dancing Script', cursive" }}>With love,</p>
                <p className="text-xl sm:text-2xl font-bold text-ink" style={{ fontFamily: "'Dancing Script', cursive" }}>WIFI WHIN</p>
              </motion.div>
            </div>
          </div>

          {/* SPINE — desktop only */}
          <div className="hidden lg:block w-5 shrink-0"
            style={{ background: "linear-gradient(90deg,#d4c9b0,#bfb49a 20%,#3d2e1a 45%,#3d2e1a 55%,#bfb49a 80%,#d4c9b0)", boxShadow: "inset 0 0 8px rgba(0,0,0,0.25)" }} />

          {/* Mobile divider */}
          <div className="lg:hidden h-px w-full" style={{ background: "linear-gradient(90deg,transparent 5%,rgba(61,46,26,0.12) 30%,rgba(61,46,26,0.18) 50%,rgba(61,46,26,0.12) 70%,transparent 95%)" }} />

          {/* RIGHT PAGE — Actions on parchment */}
          <div className="parchment lg:w-[320px] xl:w-[360px] p-3 sm:p-4 lg:p-8 flex flex-col justify-center shrink-0 relative overflow-hidden">
            <motion.div className="mb-2 sm:mb-4 lg:mb-6 hidden lg:block"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.6 }}>
              <p className="text-[10px] tracking-[0.2em] uppercase text-ink3/50" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Your next step</p>
              <div className="mt-1.5 h-px w-10" style={{ background: "linear-gradient(90deg,rgba(212,168,67,0.35),transparent)" }} />
            </motion.div>

            <div className="flex flex-row lg:flex-col gap-2 sm:gap-2.5 lg:gap-3">
              {[
                { v: "prayer" as View, title: "Prayer Request", sub: "We'll pray with you", color: "#17b6c5",
                  icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> },
                { v: "gospel" as View, title: "Know Christ", sub: "Who He is & why He came", color: "#d4a843",
                  icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M12 2v20M5 5h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
                { v: "bible" as View, title: "Read the Word", sub: "Gospel of John", color: "#17b6c5",
                  icon: <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" strokeWidth="1.5"/></svg> },
              ].map((btn, i) => (
                <motion.button key={btn.v} onClick={() => onNav(btn.v)}
                  className="flex-1 lg:flex-initial group relative rounded-xl p-3 sm:p-4 cursor-pointer text-left transition-all duration-300 overflow-hidden"
                  style={{
                    background: "linear-gradient(145deg,rgba(15,33,54,0.9),rgba(11,25,41,0.95))",
                    border: `1px solid ${btn.color}18`,
                    boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                  }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.4 + i * 0.15, duration: 0.5 }}
                  whileHover={{ y: -2, boxShadow: `0 8px 25px rgba(0,0,0,0.3), 0 0 15px ${btn.color}10` }}
                  whileTap={{ scale: 0.97 }}>
                  <div className="relative flex items-center gap-3">
                    <div className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: `${btn.color}15`, color: btn.color }}>
                      {btn.icon}
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-white/85">{btn.title}</p>
                      <p className="text-[10px] text-white/30 hidden sm:block">{btn.sub}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Verse */}
            <motion.p className="mt-4 lg:mt-6 text-[10px] italic text-ink3/40 leading-relaxed hidden lg:block"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}>
              &ldquo;For I know the plans I have for you,&rdquo; declares the Lord. &ldquo;Plans to give you hope and a future.&rdquo;
              <span className="block mt-0.5 not-italic text-ink3/25">&mdash; Jeremiah 29:11</span>
            </motion.p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════
//  VIEW: PRAYER FORM
// ═══════════════════════════════════════════════
function PrayerView({ onBack }: { onBack: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <motion.div className="absolute inset-0 flex items-center justify-center z-20 px-4"
      style={{ background: "rgba(11,25,41,0.6)", backdropFilter: "blur(20px)" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="parchment rounded-2xl p-6 sm:p-8 w-full max-w-md relative overflow-hidden"
        style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
        <button onClick={onBack} className="absolute top-4 right-4 text-ink3/50 hover:text-ink2 transition-colors cursor-pointer text-xl">&times;</button>
        {done ? (
          <div className="text-center py-8">
            <p className="text-3xl text-ink font-bold" style={{ fontFamily: "'Dancing Script', cursive" }}>Thank you</p>
            <p className="text-ink2 text-sm mt-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>We&apos;ll be praying with you.</p>
            <button onClick={onBack} className="mt-5 px-6 py-2 rounded-lg text-sm font-medium cursor-pointer text-white" style={{ background: "linear-gradient(135deg,#17b6c5,#0e8a96)" }}>
              Back to letter
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-ink" style={{ fontFamily: "'Dancing Script', cursive" }}>Prayer Request</h2>
            <p className="text-xs text-ink3 mt-1 mb-5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Let us carry this with you.</p>
            <form onSubmit={e => { e.preventDefault(); setDone(true); }} className="space-y-3">
              <input required type="text" placeholder="Full name" className="w-full bg-cream2/50 border border-ink/8 rounded-lg px-4 py-2.5 text-ink text-sm placeholder:text-ink3/40 focus:outline-none focus:ring-1 focus:ring-teal/30" />
              <input required type="email" placeholder="Email address" className="w-full bg-cream2/50 border border-ink/8 rounded-lg px-4 py-2.5 text-ink text-sm placeholder:text-ink3/40 focus:outline-none focus:ring-1 focus:ring-teal/30" />
              <input required type="tel" placeholder="Phone number" className="w-full bg-cream2/50 border border-ink/8 rounded-lg px-4 py-2.5 text-ink text-sm placeholder:text-ink3/40 focus:outline-none focus:ring-1 focus:ring-teal/30" />
              <textarea rows={3} placeholder="Your prayer request (optional)" className="w-full bg-cream2/50 border border-ink/8 rounded-lg px-4 py-2.5 text-ink text-sm placeholder:text-ink3/40 focus:outline-none focus:ring-1 focus:ring-teal/30 resize-none" />
              <button type="submit" className="w-full py-2.5 rounded-lg text-sm font-semibold cursor-pointer text-white transition-all hover:brightness-110" style={{ background: "linear-gradient(135deg,#17b6c5,#0e8a96)" }}>
                Submit Request
              </button>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════
//  VIEW: GOSPEL
// ═══════════════════════════════════════════════
function GospelView({ onBack }: { onBack: () => void }) {
  return (
    <motion.div className="absolute inset-0 flex items-center justify-center z-20 px-4"
      style={{ background: "rgba(11,25,41,0.6)", backdropFilter: "blur(20px)" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="parchment rounded-2xl p-6 sm:p-8 w-full max-w-lg relative overflow-hidden max-h-[90vh] overflow-y-auto"
        style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
        <button onClick={onBack} className="absolute top-4 right-4 text-ink3/50 hover:text-ink2 transition-colors cursor-pointer text-xl">&times;</button>
        <h2 className="text-2xl sm:text-3xl font-bold text-ink" style={{ fontFamily: "'Dancing Script', cursive" }}>Who is Christ?</h2>
        <div className="mt-1 mb-5 h-px w-16 bg-gradient-to-r from-teal/40 to-transparent" />
        <div className="space-y-4 text-ink2 text-sm sm:text-base leading-[1.85]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          <p>Every one of us has felt it — that something is missing. The Bible calls this separation from God, caused by sin.</p>
          <p>But God didn&apos;t leave us there. He sent His Son, Jesus Christ, to carry every wrong we&apos;ve ever done, and to die in our place.</p>
          <p>Three days later, Jesus rose from the dead. He conquered death itself. And He offers that same new life to anyone who believes.</p>
          <p className="text-ink font-semibold italic text-base sm:text-lg">
            &ldquo;For God so loved the world that He gave His one and only Son, that whoever believes in Him shall not perish but have eternal life.&rdquo;
            <span className="block text-right text-xs text-ink3 mt-1 not-italic">— John 3:16</span>
          </p>
          <p>If something in your heart is stirring right now — that&apos;s God reaching out to you.</p>
          <blockquote className="border-l-2 border-teal/30 pl-4 italic text-ink3">
            &ldquo;God, I believe Jesus is Your Son. I want to follow You. Come into my life and make me new. Amen.&rdquo;
          </blockquote>
          <p>If you prayed that — <strong className="text-ink">welcome to the family</strong>.</p>
        </div>
        <button onClick={onBack} className="mt-5 px-6 py-2 rounded-lg text-sm font-medium cursor-pointer text-white" style={{ background: "linear-gradient(135deg,#17b6c5,#0e8a96)" }}>
          Back to letter
        </button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════
//  VIEW: BIBLE READER
// ═══════════════════════════════════════════════
function BibleView({ onBack }: { onBack: () => void }) {
  const [ch, setCh] = useState(1);
  const [verses, setVerses] = useState<{ verse: number; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://bible-api.com/john+${ch}?translation=web`)
      .then(r => r.json())
      .then(d => setVerses(d.verses.map((v: { verse: number; text: string }) => ({ verse: v.verse, text: v.text.trim() }))))
      .catch(() => setVerses([]))
      .finally(() => setLoading(false));
  }, [ch]);

  return (
    <motion.div className="absolute inset-0 flex items-center justify-center z-20 px-4"
      style={{ background: "rgba(11,25,41,0.6)", backdropFilter: "blur(20px)" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="parchment rounded-2xl w-full max-w-lg relative overflow-hidden flex flex-col"
        style={{ maxHeight: "90vh", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
        <button onClick={onBack} className="absolute top-4 right-4 text-ink3/50 hover:text-ink2 transition-colors cursor-pointer text-xl z-10">&times;</button>
        <div className="p-5 sm:p-7 pb-0">
          <p className="text-[10px] text-ink3/50 uppercase tracking-[0.15em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Gospel of John</p>
          <div className="flex items-center justify-between mt-1">
            <h2 className="text-xl sm:text-2xl font-bold text-ink" style={{ fontFamily: "'Dancing Script', cursive" }}>Chapter {ch}</h2>
            <div className="flex items-center gap-1.5">
              <button disabled={ch <= 1} onClick={() => setCh(c => c - 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-ink3 hover:bg-cream2 disabled:opacity-20 cursor-pointer text-xs">&larr;</button>
              <span className="text-[10px] text-ink3/40">{ch}/21</span>
              <button disabled={ch >= 21} onClick={() => setCh(c => c + 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-ink3 hover:bg-cream2 disabled:opacity-20 cursor-pointer text-xs">&rarr;</button>
            </div>
          </div>
        </div>
        <div className="mx-5 sm:mx-7 my-3 h-px bg-gradient-to-r from-transparent via-ink/6 to-transparent" />
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 pb-5 sm:pb-7" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          {loading ? (
            <div className="py-10 flex justify-center">
              <motion.div className="w-5 h-5 rounded-full border-2 border-ink/10 border-t-teal/50" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
            </div>
          ) : (
            <div className="text-ink2 leading-[2] text-sm sm:text-base">
              {verses.map(v => (
                <span key={v.verse}>
                  <sup className="text-[9px] text-teal/40 mr-0.5 font-sans">{v.verse}</sup>{v.text}{" "}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════
//  ROOT PAGE
// ═══════════════════════════════════════════════
export default function Home() {
  const [view, setView] = useState<View>("envelope");

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-navy">
      <Particles />

      <AnimatePresence mode="wait">
        {view === "envelope" && <EnvelopeView key="env" onOpen={() => setView("letter")} />}
        {view === "letter" && <LetterView key="let" onNav={setView} />}
      </AnimatePresence>

      <AnimatePresence>
        {view === "prayer" && <PrayerView key="pray" onBack={() => setView("letter")} />}
        {view === "gospel" && <GospelView key="gos" onBack={() => setView("letter")} />}
        {view === "bible" && <BibleView key="bib" onBack={() => setView("letter")} />}
      </AnimatePresence>
    </div>
  );
}
