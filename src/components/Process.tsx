import { motion } from "framer-motion";
import { CalendarCheck, MessageSquareQuote, Sparkle, HeartHandshake } from "lucide-react";

const STEPS = [
  {
    icon: CalendarCheck,
    n: "01",
    title: "Agende seu horário",
    desc:
      "Fale com a gente pelo WhatsApp ou telefone. Diga o seu animal, o serviço e a disponibilidade — combinamos o melhor horário sem fila e sem aperto.",
  },
  {
    icon: MessageSquareQuote,
    n: "02",
    title: "Conversa & avaliação",
    desc:
      "Na chegada, escutamos você e observamos o animal: pele, pelagem, humor, condições de saúde. Cada serviço começa com um diagnóstico gentil do que ele precisa.",
  },
  {
    icon: Sparkle,
    n: "03",
    title: "Cuidado realizado",
    desc:
      "Banho, tosa, consulta ou hospedagem — executado com calma, produtos certos e supervisão. Você recebe atualizações quando o atendimento é mais longo.",
  },
  {
    icon: HeartHandshake,
    n: "04",
    title: "Devolução & orientação",
    desc:
      "Na entrega, explicamos o que foi feito, o que observamos e o que recomendamos para os próximos dias. Você sai com o seu animal — e com o que precisa para cuidar dele em casa.",
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      className="relative overflow-hidden bg-[#F4EEE0] py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D8CFB8] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto mb-16 max-w-2xl text-center sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.5 }}
            className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#C2693C]"
          >
            Como funciona
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 font-display text-[2.2rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#1E3225] sm:text-[3rem]"
          >
            Do primeiro contato à{" "}
            <span className="italic text-[#C2693C]">orientação em casa</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-5 w-full max-w-xl text-[15px] leading-relaxed text-[#3C4A3E]"
          >
            Um caminho simples e transparente. Você sempre sabe o que está
            acontecendo com o seu animal — antes, durante e depois.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* connecting line (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[2.25rem] hidden h-px bg-[#D8CFB8] lg:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group relative flex flex-col"
                >
                  {/* node */}
                  <div className="relative z-10 mb-6 flex items-center gap-4 lg:flex-col lg:items-start lg:gap-0">
                    <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-2 border-[#2F4A37]/20 bg-[#FBF7EE] text-[#2F4A37] shadow-sm transition-all duration-300 group-hover:border-[#C2693C] group-hover:text-[#C2693C]">
                      <Icon size={24} strokeWidth={1.7} />
                    </span>
                    <span className="font-display text-3xl font-semibold text-[#D9A679] lg:absolute lg:right-0 lg:top-0 lg:text-4xl">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="font-display text-[1.25rem] font-semibold leading-tight text-[#1E3225]">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#3C4A3E]">
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
