import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Menu, X, Phone, Leaf, MessageCircle } from "lucide-react";

const LINKS = [
  { id: "#manifesto", label: "Manifesto" },
  { id: "#servicos", label: "Serviços" },
  { id: "#diferenciais", label: "Diferenciais" },
  { id: "#processo", label: "Processo" },
  { id: "#ambiente", label: "Ambiente" },
  { id: "#depoimentos", label: "Depoimentos" },
  { id: "#faq", label: "Dúvidas" },
  { id: "#contato", label: "Contato" },
];

const WHATSAPP_URL = "https://wa.me/5512982252022";
const PHONE_DISPLAY = "(12) 98225-2022";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  // Track breakpoints so we only render the nav variant that is actually
  // visible (avoids leaving display:none elements in the initial DOM, which
  // are flagged as invisible by the accessibility audit).
  const [isMd, setIsMd] = useState(false);
  const [isLg, setIsLg] = useState(false);
  const { scrollY } = useScroll();

  const headerBg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(244,238,224,0.55)", "rgba(244,238,224,0.92)"]
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 80],
    ["rgba(216,207,184,0)", "rgba(216,207,184,0.9)"]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mdMq = window.matchMedia("(min-width: 768px)");
    const lgMq = window.matchMedia("(min-width: 1024px)");
    const onMd = () => setIsMd(mdMq.matches);
    const onLg = () => setIsLg(lgMq.matches);
    onMd();
    onLg();
    mdMq.addEventListener("change", onMd);
    lgMq.addEventListener("change", onLg);
    return () => {
      mdMq.removeEventListener("change", onMd);
      lgMq.removeEventListener("change", onLg);
    };
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) =>
      document.querySelector(l.id)
    ).filter(Boolean) as Element[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        style={{ backgroundColor: headerBg, borderColor: headerBorder }}
        className="sticky top-0 z-50 w-full border-b backdrop-blur-md"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2.5"
            aria-label="Floradas Pet Shop — início"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2F4A37] text-[#F4EEE0] shadow-sm transition-transform duration-300 group-hover:rotate-12">
              <Leaf size={17} strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.35rem] font-semibold tracking-tight text-[#243027]">
                Floradas
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#5E7A5C]">
                Pet Shop
              </span>
            </span>
          </a>

          {/* Desktop links */}
          {isLg && (
            <ul className="flex items-center gap-1">
              {LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.id}
                      className="group relative px-3 py-2 text-[13.5px] font-medium text-[#3C4A3E] transition-colors hover:text-[#C2693C]"
                    >
                      <span className="relative z-10">{link.label}</span>
                      <span
                        className={`absolute bottom-1 left-3 right-3 h-[2px] origin-left bg-[#C2693C] transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Desktop CTA */}
          {isMd && (
            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full border-2 border-[#2F4A37]/30 bg-[#2F4A37]/10 px-4 py-2 text-[13px] font-semibold text-[#243027] backdrop-blur-sm transition-all duration-300 hover:border-[#2F4A37]/60 hover:bg-[#2F4A37]/15"
              >
                <Phone size={14} className="text-[#5E7A5C]" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full bg-[#C2693C] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(194,105,60,0.7)] transition-all duration-300 hover:bg-[#A4542C] hover:shadow-[0_12px_28px_-8px_rgba(194,105,60,0.8)]"
              >
                <MessageCircle size={15} />
                <span>Agendar</span>
                <motion.span
                  aria-hidden
                  className="inline-block"
                  whileHover={{ x: 3 }}
                >
                  →
                </motion.span>
              </a>
            </div>
          )}

          {/* Mobile toggle */}
          {!isMd && (
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CFB8] bg-[#FBF7EE]/80 text-[#243027]"
              aria-label="Abrir menu"
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          )}
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] md:hidden"
          >
            <div
              className="absolute inset-0 bg-[#1E3225]/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-[340px] flex-col bg-[#F4EEE0] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D8CFB8] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2F4A37] text-[#F4EEE0]">
                    <Leaf size={17} />
                  </span>
                  <span className="font-display text-xl font-semibold text-[#243027]">
                    Floradas
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CFB8] text-[#243027]"
                >
                  <X size={20} />
                </button>
              </div>
              <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                  >
                    <a
                      href={link.id}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-medium text-[#243027] transition-colors hover:bg-[#ECE4D2] hover:text-[#C2693C]"
                    >
                      {link.label}
                      <span className="text-[#8BA888]">→</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="space-y-2.5 border-t border-[#D8CFB8] px-5 py-5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#C2693C] px-5 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle size={16} /> Agendar pelo WhatsApp
                </a>
                <a
                  href={`tel:+5512982252022`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-[#2F4A37]/30 px-5 py-3 text-sm font-semibold text-[#243027]"
                >
                  <Phone size={15} /> {PHONE_DISPLAY}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
