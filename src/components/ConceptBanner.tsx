import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed =
        sessionStorage.getItem("floradas_concept_dismissed") === "1";
    } catch {
      /* ignore */
    }
    if (dismissed) return;

    // Only reveal the banner once the user has scrolled past the entire hero
    // so the floating banner never overlaps the hero CTA.
    const hero = document.getElementById("top");
    const heroHeight = hero ? hero.getBoundingClientRect().height : window.innerHeight;
    const threshold = heroHeight;

    const onScroll = () => {
      if (window.scrollY >= threshold) {
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("floradas_concept_dismissed", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-[60] max-w-[320px] rounded-2xl border border-[#3C4A3E]/40 bg-[#1E3225]/95 p-4 pr-10 text-left shadow-2xl backdrop-blur-md"
          role="status"
        >
          <button
            onClick={close}
            aria-label="Fechar aviso"
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-[#F4EEE0]/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={15} />
          </button>
          <div className="flex items-start gap-2.5">
            <Sparkles
              size={16}
              className="mt-0.5 shrink-0 text-[#D9A679]"
              aria-hidden="true"
            />
            <p className="text-[12px] leading-relaxed text-[#F4EEE0]/90">
              <span className="font-semibold text-white">
                Proposta conceitual.
              </span>{" "}
              Esta página é um estudo autoral não oficial. Conteúdo e dados
              podem ser fictícios e devem ser confirmados antes da publicação.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
