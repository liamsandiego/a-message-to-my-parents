import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  ChevronDown,
  Sparkles,
  ArrowUp,
  BookOpen
} from "lucide-react";
import heroImg from "../assets/photo-hero.jpg";
import beginningImg from "../assets/photo-beginning.jpg";
import journeyImg from "../assets/photo-journey.jpg";

// Google Fonts are imported via src/index.css
// Standard color palette matches guidelines and prompt constraints:
// - Background: Warm cream (#F5F0E8)
// - Primary text: Dark brown (#2C2416)
// - Accent color: Soft gold (#C9A227)

export default function App() {
  // UI States
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for 'Back to top' button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const scrollToLetter = () => {
    const element = document.getElementById("letter-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // The exact raw Taglish letter requested by the user, split into clean structural paragraphs
  const letterParagraphs = [
    {
      id: "p1",
      text: "Hi, Ma and Dad. So, ano, HAHAHAHAHAH.",
      style: "text-2xl md:text-3xl font-handwritten font-bold text-dark-brown leading-relaxed tracking-wide text-center md:text-left"
    },
    {
      id: "p2",
      text: "I just want to make this message dedicated to you — my beneficiaries and my biggest supporters throughout my whole school career. I'm so thankful that you helped me reach what and who I am now. I know I still have a lot of setbacks and imperfections, but thanks to you, I am able to work through them and be a better person every single day.",
      style: "text-lg md:text-xl font-handwritten text-dark-brown/95 leading-loose text-justify indent-8"
    },
    {
      id: "p3",
      text: "Ma, thank you for the emotional support you always give me, and for the financial support too. Knowing our financial situation, you still didn't think twice about supporting me in pursuing my dreams.",
      style: "text-lg md:text-xl font-handwritten text-dark-brown/95 leading-loose text-justify indent-8 border-l-2 border-gold/30 pl-4 py-1 italic"
    },
    {
      id: "p4",
      text: "Dad, thank you for the advice you always give and for the support whenever I had nothing. Your insights and advice have been so helpful to me.",
      style: "text-lg md:text-xl font-handwritten text-dark-brown/95 leading-loose text-justify indent-8 border-l-2 border-gold/30 pl-4 py-1 italic"
    },
    {
      id: "p5",
      text: "I'm thankful that you gave me the chance to fulfill my dreams. Oh, diba? Hindi na ako 'thank you for anything' HAHAHAHAHAHA. But jokes aside, I hope that one day, through this journey of mine, I can repay you and show you my growth.",
      style: "text-lg md:text-xl font-handwritten text-dark-brown/95 leading-loose text-justify indent-8"
    },
    {
      id: "p6",
      text: "Ayun lang. Thank you again.",
      style: "text-xl md:text-2xl font-handwritten font-semibold text-dark-brown mt-4 text-right"
    }
  ];

  return (
    <div className="paper-grain min-h-screen relative overflow-x-hidden font-sans text-dark-brown selection:bg-gold/20 selection:text-gold-dark" id="app-root">
      
      {/* Decorative Gold Border Outline along the entire window like a high-end card */}
      <div className="hidden lg:block fixed inset-4 border border-gold/15 pointer-events-none z-50 rounded" />

      {/* SECTION 1: HERO / OPENING */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background photo + dark ambient bottom-heavy gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="To My Supporters"
            className="w-full h-full object-cover object-center scale-[1.03] transform filter contrast-[1.05] brightness-90 transition-all duration-700"
          />
          {/* Subtle warm overlay to blend image nicely */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-brown/40 via-dark-brown/60 to-dark-brown/95" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-dark-brown/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 px-6 max-w-4xl mx-auto flex flex-col items-center justify-center h-full">
          <span className="text-gold uppercase tracking-widest text-xs md:text-sm font-semibold mb-3 font-sans flex items-center gap-2 drop-shadow-md">
            <Sparkles className="w-4 h-4 text-gold-light animate-pulse-gold" />
            Dedicated to Ma & Dad
          </span>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-cream mb-6 leading-tight drop-shadow-xl select-none">
            To My Biggest Supporters
          </h1>
          
          <p className="font-serif italic text-base sm:text-lg md:text-2xl text-cream/80 font-light max-w-2xl leading-relaxed drop-shadow-md">
            "A letter for Ma and Dad, whose warmth and belief shaped who I am today."
          </p>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 z-10 w-full flex flex-col items-center justify-center">
          <button 
            onClick={scrollToLetter} 
            className="group flex flex-col items-center gap-2 text-cream/75 hover:text-gold transition-colors duration-300 font-sans tracking-widest text-xs font-medium cursor-pointer"
          >
            <span className="uppercase tracking-widest text-xs">Scroll to read</span>
            <ChevronDown className="w-5 h-5 animate-bounce group-hover:translate-y-1 transition-transform duration-300 text-gold" />
          </button>
        </div>
      </section>


      {/* SECTION 2: THE LETTER */}
      <section id="letter-section" className="py-24 px-4 md:px-8 max-w-6xl mx-auto flex flex-col items-center relative z-10">
        
        {/* Parchment letter aesthetic container */}
        <div className="w-full max-w-3xl bg-[#FAF6EE] border border-gold/10 rounded-2xl shadow-2xl p-8 md:p-14 relative my-8">
          
          {/* Paper Corner Details */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/20 rounded-tr-2xl pointer-events-none" />
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold/20 rounded-tl-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/20 rounded-br-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/20 rounded-bl-2xl pointer-events-none" />

          {/* Letter header decorations */}
          <div className="flex justify-center mb-8">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent w-40 self-center" />
            <span className="mx-4 text-gold">
              <BookOpen className="w-6 h-6 stroke-1 animate-float" />
            </span>
            <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent w-40 self-center" />
          </div>

          {/* Staggered Letter Paragraph blocks */}
          <div className="space-y-8 relative">
            {letterParagraphs.map((par, idx) => (
              <motion.div
                key={par.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.9, delay: idx * 0.15, ease: "easeOut" }}
                className={par.style}
              >
                {par.text}
              </motion.div>
            ))}
          </div>

          {/* Signature Line with Pulsing Gold Heart */}
          <div className="mt-14 pt-8 border-t border-gold/15 flex flex-col items-center justify-center">
            <div className="flex items-center gap-1 mb-3">
              <Heart className="w-6 h-6 text-red-500 fill-red-500 animate-pulse-gold scale-125" />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-center"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-gold-dark tracking-wide py-2 pr-1 drop-shadow-sm">
                "Engr. na ang anak niyo!"
              </h2>
              <div className="h-1 w-32 bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto mt-2" />
            </motion.div>
          </div>
        </div>

        {/* Tiny quote accent separator */}
        <div className="text-center mt-12 max-w-sm text-dark-brown/40 font-serif italic text-xs tracking-widest uppercase">
          ✦ Forever grateful for your unconditional sacrifices ✦
        </div>
      </section>


      {/* SECTION 3: THEN & NOW GALLERY */}
      <section className="py-24 bg-cream/50 relative z-10 border-t border-b border-dark-brown/5">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          
          {/* Title */}
          <div className="text-center mb-16">
            <span className="text-gold font-sans text-xs uppercase tracking-widest font-semibold block mb-2">Our Journey</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-dark-brown">
              Then & Now
            </h2>
            <div className="w-16 h-[2px] bg-gold mx-auto mt-4" />
          </div>

          {/* Photos Container (Responsive: stacks on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center justify-center">
            
            {/* Childhood Photo Card - Left (Rotated -1.5deg for scrapbook feel) */}
            <motion.div
              initial={{ opacity: 0, x: -40, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="family-polaroid bg-white p-5 pb-8 rounded shadow-lg transform -rotate-2 hover:rotate-0 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 max-w-sm mx-auto border border-dark-brown/5 group cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-cream overflow-hidden rounded-sm mb-4">
                <img
                  src={beginningImg}
                  alt="Childhood starting memories"
                  className="w-full h-full object-cover grayscale-[30%] mix-blend-multiply group-hover:grayscale-0 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gold/5 mix-blend-color-burn pointer-events-none" />
              </div>
              <div className="text-center">
                <h3 className="font-handwritten text-2xl text-dark-brown font-semibold mb-1">
                  The Beginning
                </h3>
                <p className="font-sans text-xs tracking-wide uppercase text-dark-brown/55 italic">
                  Where it all started
                </p>
              </div>
            </motion.div>

            {/* Recent/Graduation Photo Card - Right (Rotated 1.5deg) */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="family-polaroid bg-white p-5 pb-8 rounded shadow-lg transform rotate-2 hover:rotate-0 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 max-w-sm mx-auto border border-dark-brown/5 group cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-cream overflow-hidden rounded-sm mb-4">
                <img
                  src={journeyImg}
                  alt="Graduation memories"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gold/5 mix-blend-overlay pointer-events-none" />
              </div>
              <div className="text-center">
                <h3 className="font-handwritten text-2xl text-dark-brown font-semibold mb-1">
                  The Journey
                </h3>
                <p className="font-sans text-xs tracking-wide uppercase text-dark-brown/55 italic">
                  Pursuing the big dream
                </p>
              </div>
            </motion.div>

          </div>
          
          <p className="text-center italic font-serif text-dark-brown/60 text-sm mt-12 max-w-lg mx-auto leading-relaxed">
            "Your countless trials, compromises, and quiet smiles gave me the wings to reach this summit."
          </p>
        </div>
      </section>


      {/* SECTION 4: CLOSING / DEDICATION */}
      <section className="py-24 relative z-10 w-full overflow-hidden bg-gradient-to-b from-[#F5F0E8] via-[#ECE5D9] to-[#EFEAE0] flex flex-col items-center justify-center text-center">
        
        {/* Subtle decorative golden particles in the background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-10 left-[15%] w-3 h-3 bg-gold rounded-full blur-[1px] animate-sparkle" style={{ animationDelay: "0s" }} />
          <div className="absolute top-[40%] right-[10%] w-4 h-4 bg-gold rounded-full blur-[1px] animate-sparkle" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-[20%] left-[25%] w-2 h-2 bg-gold rounded-full blur-[2px] animate-sparkle" style={{ animationDelay: "2s" }} />
          <div className="absolute top-[70%] left-[8%] w-3 h-3 bg-gold rounded-full blur-[1px] animate-sparkle" style={{ animationDelay: "1.5s" }} />
          <div className="absolute bottom-[10%] right-[30%] w-5 h-5 bg-gold rounded-full blur-[2px] animate-sparkle" style={{ animationDelay: "0.5s" }} />
        </div>

        <div className="relative z-10 px-6 max-w-3xl mx-auto">
          <span className="text-gold text-2xl font-handwritten mb-2 block animate-float">Thank you</span>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-dark-brown tracking-tight mb-6">
            This is just the beginning.
          </h2>

          <div className="w-12 h-[1px] bg-gold/50 mx-auto my-6" />

          <p className="font-sans text-sm md:text-lg text-dark-brown/80 max-w-xl mx-auto uppercase tracking-widest font-medium mb-12">
            Thank you for everything, Ma and Dad. 
            <br />
            <span className="text-gold-dark mt-2 block font-serif tracking-normal capitalize font-semibold text-xl md:text-2xl">
              — Your Engineer, Liam
            </span>
          </p>

          <div className="flex justify-center gap-4">
            <span className="w-2 h-2 rounded-full bg-gold/50" />
            <span className="w-2 h-2 rounded-full bg-gold" />
            <span className="w-2 h-2 rounded-full bg-gold/50" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-xs text-dark-brown/40 border-t border-dark-brown/5 z-10 relative">
        <p>© 2026 Tribute of Gratitude. Built with deep love.</p>
      </footer>

      {/* Back to Top Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="bg-dark-brown text-cream hover:bg-gold hover:text-dark-brown p-3 rounded-full shadow-lg transition-colors duration-300 flex items-center justify-center cursor-pointer"
              title="Back to Top"
              id="back-to-top-btn"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
