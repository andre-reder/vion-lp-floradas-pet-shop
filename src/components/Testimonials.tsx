import { motion } from "framer-motion";
import { Star, Quote, PawPrint } from "lucide-react";

const REVIEWS = [
  {
    name: "Marina Alves",
    pet: "tutora do Theo, vira-lata caramelo",
    stars: 5,
    text:
      "Levei o Theo com medo de banho pela primeira vez e ele saiu tranquilo, cheiroso e feliz. A equipe explicou tudo, sem pressa. Virei cliente.",
  },
  {
    name: "Rafael Monteiro",
    pet: "tutor da Mel, shih-tzu",
    stars: 5,
    text:
      "A tosa ficou do jeito que eu queria — sem aquele acabamento genérico de pet shop. Dá pra sentir que conhecem o animal antes de cortar.",
  },
  {
    name: "Juliana Reis",
    pet: "tutora do Loki, gato laranja",
    stars: 4,
    text:
      "Atendimento de gato é sempre complicado, mas eles têm paciência de verdade. O Loki voltou calmo e a orientação sobre a alimentação ajudou muito.",
  },
  {
    name: "Carlos Eduardo",
    pet: "tutor da Nina, golden retriever",
    stars: 5,
    text:
      "Deixei a Nina na hospedagem numa viagem e recebi fotos todos os dias. Voltei tranquilo, sabendo que ela foi bem cuidada. Recomendo sem pensar.",
  },
  {
    name: "Patrícia Gomes",
    pet: "tutora do Max, poodle idoso",
    stars: 5,
    text:
      "O Max é idoso e precisa de cuidado redobrado. A atenção com ele, com a pele e com o ritmo foi o que me conquistou. Lugar de gente que ama animal.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden bg-[#ECE4D2] py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#D9A679]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:mb-20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5 }}
              className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#C2693C]"
            >
              Depoimentos
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 font-display text-[2.2rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#1E3225] sm:text-[3rem]"
            >
              O que dizem{" "}
              <span className="italic text-[#C2693C]">quem volta</span>.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-sm text-[14px] leading-relaxed text-[#5E6B5C] md:text-right"
          >
            Avaliações ilustrativas, representativas do que tutores do segmento
            costumam relatar. Substitua por depoimentos reais antes de
            publicar.
          </motion.p>
        </div>

        {/* Masonry-ish grid */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="mb-6 break-inside-avoid rounded-[var(--radius-card)] border border-[#D8CFB8] bg-[#FBF7EE] p-6 shadow-[var(--shadow-subtle)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)] sm:p-7"
            >
              <div className="flex items-start justify-between">
                <Quote
                  size={28}
                  className="text-[#C2693C]/40"
                  aria-hidden
                />
                <div className="flex gap-0.5" aria-label={`${r.stars} de 5 estrelas`}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={
                        s < r.stars
                          ? "fill-[#C2693C] text-[#C2693C]"
                          : "text-[#D8CFB8]"
                      }
                      aria-hidden
                    />
                  ))}
                </div>
              </div>

              <blockquote className="mt-4 text-[15px] leading-relaxed text-[#243027]">
                "{r.text}"
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3 border-t border-[#E4DCC6] pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F4A37] text-[#F4EEE0]">
                  <PawPrint size={15} />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#1E3225]">
                    {r.name}
                  </p>
                  <p className="text-[12px] text-[#5E6B5C]">{r.pet}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
