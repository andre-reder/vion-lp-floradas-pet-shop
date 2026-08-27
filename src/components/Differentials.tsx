import { motion } from "framer-motion";
import {
  Heart,
  Clock,
  Sparkles,
  ShieldCheck,
  Users,
} from "lucide-react";

const REASONS = [
  {
    icon: Heart,
    title: "Atendimento humanizado",
    desc:
      "Tratamos cada animal pelo nome, pelo ritmo e pelo humor do dia. Ninguém é 'o próximo da fila'. O dono é escutado antes de qualquer procedimento — e o animal, observado.",
  },
  {
    icon: Clock,
    title: "Sem pressa, sem atropelo",
    desc:
      "Reservamos tempo real para cada atendimento. Um banho não vira corrida contra o relógio. O resultado aparece no conforto do animal ao voltar para casa.",
  },
  {
    icon: Sparkles,
    title: "Higiene e produtos selecionados",
    desc:
      "Ambiente limpo a cada atendimento, produtos escolhidos por tipo de pele e pelagem, materiais higienizados entre um pet e outro. O cuidado com o espaço é parte do cuidado com o animal.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança em primeiro lugar",
    desc:
      "Supervisão constante durante hospedagem e day care, equipamento adequado para cada porte, protocolos claros de emergência. Você viaja ou trabalha sabendo que o seu pet está em boas mãos.",
  },
  {
    icon: Users,
    title: "Você faz parte do cuidado",
    desc:
      "Explicamos o que fizemos, o que observamos e o que recomendamos. O cuidado não termina na porta da loja — ele continua em casa, com você, por meio da orientação que damos.",
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden bg-[#ECE4D2] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16 lg:gap-24">
          {/* Left — sticky heading */}
          <div className="md:sticky md:top-28 md:self-start">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5 }}
              className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#C2693C]"
            >
              Por que Floradas
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 font-display text-[2.1rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#1E3225] sm:text-[2.6rem] md:text-[3rem]"
            >
              Não é pressa. <br />
              É <span className="italic text-[#C2693C]">presença</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[#3C4A3E]"
            >
              Existem muitos pet shops. A diferença está em como cada animal é
              tratado quando ninguém está olhando — e em como o dono é incluído
              em cada decisão.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 hidden rounded-2xl border border-[#D8CFB8] bg-[#FBF7EE] p-5 md:block"
            >
              <p className="font-display text-lg italic leading-snug text-[#1E3225]">
                "O melhor elogio que recebemos é um animal que chega feliz e
                sai tranquilo."
              </p>
              <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-[#5E7A5C]">
                — Equipe Floradas
              </p>
            </motion.div>
          </div>

          {/* Right — reasons list */}
          <ul className="flex flex-col">
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.li
                  key={r.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.55, delay: i * 0.06 }}
                  className="group relative grid grid-cols-[auto_1fr] gap-5 border-b border-[#D8CFB8] py-7 first:border-t first:pt-8 sm:gap-7 sm:py-8"
                >
                  <div className="flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#5E7A5C]/40 bg-[#FBF7EE] text-[#2F4A37] transition-all duration-300 group-hover:border-[#C2693C] group-hover:bg-[#C2693C] group-hover:text-white sm:h-14 sm:w-14">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="mt-2 font-display text-[11px] font-semibold text-[#8BA888]">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-display text-[1.3rem] font-semibold leading-tight text-[#1E3225] sm:text-[1.5rem]">
                      {r.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-[#3C4A3E]">
                      {r.desc}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
