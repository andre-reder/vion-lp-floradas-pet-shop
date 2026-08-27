import { useRef, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { MessageCircle, Sparkles, Leaf, PawPrint } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5512982252022";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const decorRotate = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const decorY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  const titleWords = ["Onde", "cada", "animal", "floresce."];

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[calc(100svh-5.25rem)] overflow-hidden bg-[#F4EEE0] pt-4 pb-6 sm:pt-10 sm:pb-12"
    >
      {/* Ambient botanical shapes */}
      <motion.div
        aria-hidden
        style={{ y: reduce ? 0 : decorY, rotate: reduce ? 0 : decorRotate }}
        className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#8BA888]/30 to-[#5E7A5C]/10 blur-3xl"
      />
      <motion.div
        aria-hidden
        style={{ y: reduce ? 0 : decorY }}
        className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-[#D9A679]/30 to-[#C2693C]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-10 lg:px-12 lg:gap-16">
        {/* Left — text */}
        <motion.div
          style={{ y: reduce ? 0 : textY }}
          className="flex flex-col items-start pt-6 sm:pt-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5E7A5C]/40 bg-[#FBF7EE]/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E7A5C] backdrop-blur-sm"
          >
            <Leaf size={13} className="text-[#5E7A5C]" />
            Pet shop em São José dos Campos
          </motion.div>

          <h1 className="font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.02em] text-[#1E3225] sm:text-[3.4rem] md:text-[3.8rem] lg:text-[4rem]">
            {titleWords.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + i * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word === "floresce." ? (
                    <span className="italic text-[#C2693C]">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            )).reduce<ReactNode[]>((acc, el, i) => {
              if (i > 0) acc.push(" ");
              acc.push(el);
              return acc;
            }, [])}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#3C4A3E] sm:mt-6 sm:text-[17px]"
          >
            Um cuidado que trata cada cão e gato como quem cuida de um jardim:
            com paciência, observação e carinho de verdade. Banho & tosa
            autorais, veterinária, hospedagem e tudo o que o seu animal precisa
            para florescer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 flex w-full flex-row flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-[#C2693C] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(194,105,60,0.8)] transition-all duration-300 hover:bg-[#A4542C] hover:shadow-[0_18px_40px_-12px_rgba(194,105,60,0.9)] sm:px-7"
            >
              <MessageCircle size={17} />
              <span>Agendar cuidado</span>
              <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#servicos"
              className="group flex items-center gap-2 rounded-full border-2 border-[#2F4A37]/40 bg-[#FBF7EE]/60 px-6 py-3.5 text-sm font-semibold text-[#243027] backdrop-blur-sm transition-all duration-300 hover:border-[#2F4A37]/70 hover:bg-[#FBF7EE]"
            >
              <Sparkles size={15} className="text-[#5E7A5C]" />
              <span>Ver serviços</span>
            </a>
          </motion.div>

          {/* Social proof (hidden on mobile to save vertical space) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-8 hidden items-center gap-4 sm:flex"
          >
            <div className="flex -space-x-2">
              {["#8BA888", "#C2693C", "#D9A679", "#5E7A5C"].map((c, i) => (
                <span
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F4EEE0] text-white"
                  style={{ backgroundColor: c }}
                >
                  <PawPrint size={13} />
                </span>
              ))}
            </div>
            <p className="text-[13px] leading-tight text-[#5E6B5C]">
              <span className="font-semibold text-[#243027]">
                Cuidado de jardim
              </span>
              <br />
              para cada etapa da vida.
            </p>
          </motion.div>
        </motion.div>

        {/* Right — visual composition */}
        <motion.div
          style={{ y: reduce ? 0 : visualY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex max-h-[42vh] items-center justify-center md:max-h-none"
        >
          <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[28px] shadow-[0_30px_80px_-30px_rgba(36,48,39,0.5)]">
            {/* Layered botanical illustration via CSS gradients (no remote image) */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#2F4A37] via-[#3C5A45] to-[#1E3225]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(217,166,121,0.45),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(139,168,136,0.5),transparent_60%)]" />

            {/* SVG botanical scene */}
            <svg
              viewBox="0 0 400 500"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden
            >
              <defs>
                <linearGradient id="leafg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#D9A679" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#C2693C" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="leafg2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8BA888" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#5E7A5C" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              {/* stems */}
              <g stroke="#D9A679" strokeWidth="2.5" fill="none" opacity="0.7">
                <path d="M200 500 C 200 380, 150 320, 140 240" />
                <path d="M200 500 C 200 400, 260 340, 270 260" />
                <path d="M200 500 C 200 420, 200 360, 200 280" />
              </g>
              {/* leaves */}
              <g>
                <ellipse cx="135" cy="225" rx="42" ry="20" fill="url(#leafg2)" transform="rotate(-30 135 225)" />
                <ellipse cx="275" cy="245" rx="44" ry="21" fill="url(#leafg)" transform="rotate(28 275 245)" />
                <ellipse cx="200" cy="265" rx="40" ry="19" fill="url(#leafg2)" transform="rotate(8 200 265)" />
                <ellipse cx="160" cy="180" rx="32" ry="15" fill="url(#leafg)" transform="rotate(-45 160 180)" opacity="0.85" />
                <ellipse cx="250" cy="190" rx="34" ry="16" fill="url(#leafg2)" transform="rotate(40 250 190)" opacity="0.85" />
              </g>
              {/* bloom */}
              <g transform="translate(200 150)">
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <ellipse
                    key={a}
                    cx="0"
                    cy="-26"
                    rx="14"
                    ry="26"
                    fill="#E8C9B8"
                    opacity="0.92"
                    transform={`rotate(${a})`}
                  />
                ))}
                <circle r="11" fill="#C2693C" />
                <circle r="6" fill="#A4542C" />
              </g>
              {/* small paw mark */}
              <g transform="translate(120 430)" opacity="0.55" fill="#F4EEE0">
                <ellipse cx="0" cy="0" rx="14" ry="10" />
                <circle cx="-10" cy="-12" r="4" />
                <circle cx="10" cy="-12" r="4" />
                <circle cx="-18" cy="-2" r="3.2" />
                <circle cx="18" cy="-2" r="3.2" />
              </g>
            </svg>

            <motion.div
              style={{ opacity: overlayOpacity }}
              className="absolute inset-0 bg-gradient-to-t from-[#1E3225]/40 via-transparent to-transparent"
            />

            {/* Floating caption card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-[#1E3225]/55 p-4 backdrop-blur-md"
            >
              <p className="font-display text-[15px] italic leading-snug text-[#F4EEE0]">
                "Cuidar é cultivar."
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#D9A679]">
                Filosofia Floradas
              </p>
            </motion.div>
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.1, type: "spring" }}
            className="absolute -right-2 -top-2 hidden rotate-3 rounded-2xl border border-[#D8CFB8] bg-[#FBF7EE] px-4 py-3 shadow-lg sm:block"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E7A5C]">
              Atendimento
            </p>
            <p className="font-display text-lg font-semibold text-[#243027]">
              Humanizado
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
