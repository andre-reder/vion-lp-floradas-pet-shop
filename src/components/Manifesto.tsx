import { useRef } from "react";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Leaf } from "lucide-react";

const STATEMENT =
  "Um animal não é um cliente. É um ser inteiro — com ritmo, humor, história e maneiras próprias de confiar. Cuidar dele é menos uma tarefa e mais um cultivo: observar, respeitar o tempo, preparar o terreno certo para que ele floresça.";

const HIGHLIGHT = new Set(["cultivo:", "floresça.", "ser", "inteiro"]);

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <>
      <span className="relative inline-block">
        <motion.span
          style={{ opacity }}
          className={
            HIGHLIGHT.has(word)
              ? "inline-block italic text-[#D9A679]"
              : "inline-block"
          }
        >
          {word}
        </motion.span>
      </span>
      {index < total - 1 ? " " : ""}
    </>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });

  const words = STATEMENT.split(" ");

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative overflow-hidden bg-[#1E3225] py-24 text-[#F4EEE0] sm:py-32"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#5E7A5C]/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[460px] w-[460px] rounded-full bg-[#C2693C]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-center gap-3 sm:mb-14"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9A679]/40 text-[#D9A679]">
            <Leaf size={16} />
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#D9A679]">
            Manifesto
          </span>
        </motion.div>

        {reduce ? (
          <p className="font-display text-[1.6rem] font-medium leading-[1.25] tracking-[-0.01em] text-[#F4EEE0] sm:text-[2.1rem] md:text-[2.6rem]">
            {STATEMENT}
          </p>
        ) : (
          <p className="font-display text-[1.6rem] font-medium leading-[1.25] tracking-[-0.01em] sm:text-[2.1rem] md:text-[2.6rem]">
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                index={i}
                total={words.length}
                progress={scrollYProgress}
              />
            ))}
          </p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 grid gap-2 overflow-hidden rounded-2xl border border-[#3C5A45] bg-[#3C5A45] sm:grid-cols-3 sm:mt-16"
        >
          {[
            {
              k: "Observar",
              v: "Cada animal é único. Antes de qualquer serviço, escutamos o dono e lemos o animal.",
            },
            {
              k: "Respeitar",
              v: "Sem pressa, sem atropelo. O tempo de cada um é o tempo de cada um.",
            },
            {
              k: "Cultivar",
              v: "Cuidado contínuo, não pontual. Acompanhamos cada etapa da vida do seu pet.",
            },
          ].map((p, i) => (
            <motion.div
              key={p.k}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#1E3225] p-6 sm:p-7"
            >
              <p className="font-display text-xl font-semibold text-[#D9A679]">
                {p.k}
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#F4EEE0]/75">
                {p.v}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
