import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  ChevronDown, 
  Sparkles, 
  ArrowUp, 
  Settings, 
  Camera, 
  Check, 
  RotateCcw, 
  Gift, 
  Smile,
  BookOpen
} from "lucide-react";

// Google Fonts are imported via src/index.css
// Standard color palette matches guidelines and prompt constraints:
// - Background: Warm cream (#F5F0E8)
// - Primary text: Dark brown (#2C2416)
// - Accent color: Soft gold (#C9A227)

// Let's declare some prebuilt high-quality warm illustration/photo defaults
const PHOTO_PRESETS = {
  default: {
    hero: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1600&auto=format&fit=crop", // Family warm sunset hands together
    beginning: "https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?q=80&w=1200&auto=format&fit=crop", // Warm childhood childhood shoes / memory
    now: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop" // Graduation mortarboard cap warm gold tone
  },
  illustration: {
    hero: "https://images.unsplash.com/photo-1506836462215-626a5ef4bb26?q=80&w=1600&auto=format&fit=crop", // Soft beach family silhouette sunset
    beginning: "https://images.unsplash.com/photo-1481142889578-dda440999096?q=80&w=1200&auto=format&fit=crop", // Nostalgic analog camera photo
    now: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop" // Gentle warm parent child laugh
  }
};

export default function App() {
  // Image URL state with custom LocalStorage fallback for real-time live editing
  const [heroImage, setHeroImage] = useState(() => {
    return localStorage.getItem("tribute_hero") || PHOTO_PRESETS.default.hero;
  });
  const [beginningImage, setBeginningImage] = useState(() => {
    return localStorage.getItem("tribute_beginning") || PHOTO_PRESETS.default.beginning;
  });
  const [nowImage, setNowImage] = useState(() => {
    return localStorage.getItem("tribute_now") || PHOTO_PRESETS.default.now;
  });

  // UI States
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [showSaveFeedback, setShowSaveFeedback] = useState(false);

  // Input states for the custom image url replacer
  const [tempHero, setTempHero] = useState(heroImage);
  const [tempBeginning, setTempBeginning] = useState(beginningImage);
  const [tempNow, setTempNow] = useState(nowImage);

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

  // Update temp inputs when states change
  useEffect(() => {
    setTempHero(heroImage);
    setTempBeginning(beginningImage);
    setTempNow(nowImage);
  }, [heroImage, beginningImage, nowImage]);

  const handleSaveImages = (e: React.FormEvent) => {
    e.preventDefault();
    setHeroImage(tempHero);
    setBeginningImage(tempBeginning);
    setNowImage(tempNow);
    localStorage.setItem("tribute_hero", tempHero);
    localStorage.setItem("tribute_beginning", tempBeginning);
    localStorage.setItem("tribute_now", tempNow);
    
    setShowSaveFeedback(true);
    setTimeout(() => {
      setShowSaveFeedback(false);
      setIsEditorOpen(false);
    }, 1500);
  };

  const handleResetPresets = () => {
    setTempHero(PHOTO_PRESETS.default.hero);
    setTempBeginning(PHOTO_PRESETS.default.beginning);
    setTempNow(PHOTO_PRESETS.default.now);
  };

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
            src={heroImage} 
            alt="To My Supporters" 
            className="w-full h-full object-cover object-center scale-[1.03] transform filter contrast-[1.05] brightness-90 transition-all duration-700"
            referrerPolicy="no-referrer"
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
                  src={beginningImage} 
                  alt="Childhood starting memories" 
                  className="w-full h-full object-cover grayscale-[30%] mix-blend-multiply group-hover:grayscale-0 transition-all duration-300"
                  referrerPolicy="no-referrer"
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
                  src={nowImage} 
                  alt="Graduation memories" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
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
              — Your Engineer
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


      {/* INTERACTIVE CONTROLS: "BACK TO TOP" BUTTON & PHOTO REPLACING DRAWER */}
      
      {/* Floating Action Elements (Bottom Right: Back to Top, Bottom Left: Customize Photos) */}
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

      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsEditorOpen(true)}
          className="bg-white/90 hover:bg-white text-dark-brown hover:text-gold border border-gold/20 p-3 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans text-xs font-semibold backdrop-blur-sm"
          title="Substitute Placeholder Photos"
          id="customization-trigger-btn"
        >
          <Camera className="w-4 h-4 animate-float" />
          <span className="hidden sm:inline">Change Photos</span>
        </button>
      </div>


      {/* PHOTO EDITOR SLIDE DRAWER / DIALOG OVERLAY */}
      <AnimatePresence>
        {isEditorOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            
            {/* Click backdrop to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsEditorOpen(false)} />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="bg-[#FAF6EE] border border-gold/20 w-full max-w-lg rounded-2xl shadow-2xl relative z-10 z-max overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-gold/10 flex items-center justify-between bg-[#EFEAE0]">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-gold-dark animate-spin-slow" />
                  <h3 className="font-serif text-lg font-bold text-dark-brown">
                    Photo URL Replacer
                  </h3>
                </div>
                <button
                  onClick={() => setIsEditorOpen(false)}
                  className="text-dark-brown/60 hover:text-dark-brown text-sm font-semibold cursor-pointer"
                >
                  ✕ Close
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleSaveImages} className="flex-1 overflow-y-auto p-6 space-y-5">
                <p className="text-xs text-dark-brown/70 leading-relaxed font-sans mb-2">
                  Paste the direct visual URLs of your actual family portraits below. Changes are saved locally on your current device.
                </p>

                {/* Preset Suggestions */}
                <div className="bg-cream/40 p-4 rounded-xl border border-gold/10">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-dark block mb-2">Design Presets</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTempHero(PHOTO_PRESETS.default.hero);
                        setTempBeginning(PHOTO_PRESETS.default.beginning);
                        setTempNow(PHOTO_PRESETS.default.now);
                      }}
                      className="text-xs bg-white hover:bg-cream border border-gold/20 px-3 py-1.5 rounded-md font-sans text-dark-brown cursor-pointer transition-all flex items-center gap-1"
                    >
                      <Gift className="w-3.5 h-3.5" /> Preset A (Warm Golden)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTempHero(PHOTO_PRESETS.illustration.hero);
                        setTempBeginning(PHOTO_PRESETS.illustration.beginning);
                        setTempNow(PHOTO_PRESETS.illustration.now);
                      }}
                      className="text-xs bg-white hover:bg-cream border border-gold/20 px-3 py-1.5 rounded-md font-sans text-dark-brown cursor-pointer transition-all flex items-center gap-1"
                    >
                      <Smile className="w-3.5 h-3.5" /> Preset B (Candid Nostalgia)
                    </button>
                  </div>
                </div>

                {/* Input 1 */}
                <div className="space-y-1">
                  <label htmlFor="hero-url" className="block text-xs font-semibold text-dark-brown font-sans uppercase tracking-wider">
                    Hero Section Background Image
                  </label>
                  <input
                    id="hero-url"
                    type="url"
                    required
                    value={tempHero}
                    onChange={(e) => setTempHero(e.target.value)}
                    className="w-full bg-white border border-gold/20 rounded-lg p-2.5 text-xs text-dark-brown focus:ring-1 focus:ring-gold focus:border-gold outline-none"
                    placeholder="https://images.unsplash.com/... (Direct Image URL)"
                  />
                </div>

                {/* Input 2 */}
                <div className="space-y-1">
                  <label htmlFor="beginning-url" className="block text-xs font-semibold text-dark-brown font-sans uppercase tracking-wider">
                    Childhood Photo (Left Polaroid)
                  </label>
                  <input
                    id="beginning-url"
                    type="url"
                    required
                    value={tempBeginning}
                    onChange={(e) => setTempBeginning(e.target.value)}
                    className="w-full bg-white border border-gold/20 rounded-lg p-2.5 text-xs text-dark-brown focus:ring-1 focus:ring-gold focus:border-gold outline-none"
                    placeholder="https://images.unsplash.com/... (Direct Image URL)"
                  />
                </div>

                {/* Input 3 */}
                <div className="space-y-1">
                  <label htmlFor="now-url" className="block text-xs font-semibold text-dark-brown font-sans uppercase tracking-wider">
                    Recent/Graduation Photo (Right Polaroid)
                  </label>
                  <input
                    id="now-url"
                    type="url"
                    required
                    value={tempNow}
                    onChange={(e) => setTempNow(e.target.value)}
                    className="w-full bg-white border border-gold/20 rounded-lg p-2.5 text-xs text-dark-brown focus:ring-1 focus:ring-gold focus:border-gold outline-none"
                    placeholder="https://images.unsplash.com/... (Direct Image URL)"
                  />
                </div>

                {/* Footer Controls inside drawer */}
                <div className="pt-4 border-t border-gold/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleResetPresets}
                    className="text-xs text-dark-brown/60 hover:text-dark-brown flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Default Placeholders
                  </button>

                  <button
                    type="submit"
                    className="bg-gold hover:bg-gold-dark text-white font-sans text-xs font-bold px-4 py-2.5 rounded-lg shadow-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {showSaveFeedback ? (
                      <>
                        <Check className="w-4 h-4 text-white" /> Saved!
                      </>
                    ) : (
                      "Apply Changes"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
