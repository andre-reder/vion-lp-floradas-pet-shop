import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar um atendimento?",
    a: "O jeito mais rápido é pelo WhatsApp ou telefone. Diga qual é o seu animal, o serviço desejado e a sua disponibilidade — combinamos o horário sem fila e sem aperto. Para serviços mais procurados, como banho & tosa aos finais de semana, vale agendar com antecedência.",
  },
  {
    q: "Atendem cães e gatos?",
    a: "Sim. A Floradas atende cães e gatos de diferentes portes e idades. Cada espécie tem suas particularidades — e o nosso time está preparado para receber ambos com o cuidado e a paciência que cada um exige.",
  },
  {
    q: "Qual é a forma de pagamento aceita?",
    a: "Aceitamos as principais formas de pagamento: dinheiro, cartões de débito e crédito, e Pix. Para pacotes recorrentes, como banho mensal, conversamos sobre a melhor condição para você.",
  },
  {
    q: "Fazem atendimento com hora marcada?",
    a: "Sim, todo o atendimento é por hora marcada. Assim conseguimos garantir tempo real para cada animal, sem superlotação e sem pressa. Eventuais atendimentos sem agenda ficam sujeitos à disponibilidade do dia.",
  },
  {
    q: "Como funciona a hospedagem e o day care?",
    a: "A hospedagem é para estadias mais longas (viagens, por exemplo) e o day care para o período do dia, enquanto você trabalha. Em ambos, o animal fica em ambiente supervisionado, com rotina de alimentação, passeio e carinho. Enviamos fotos e atualizações para você acompanhar.",
  },
  {
    q: "Meu animal é idoso ou tem necessidade especial. Vocês atendem?",
    a: "Sim. Animais idosos, com mobilidade reduzida ou condições de saúde especiais recebem atenção redobrada. Conversamos com você antes para entender as limitações e adaptar o atendimento — sempre priorizando o conforto e a segurança do seu pet.",
  },
  {
    q: "Tem estacionamento?",
    a: "Recomendamos confirmar a disponibilidade de estacionamento no momento do agendamento, pois pode variar conforme a região da loja. Pelo WhatsApp, a equipe orienta sobre a melhor forma de chegar e onde parar.",
  },
  {
    q: "Posso acompanhar o atendimento do meu pet?",
    a: "Para serviços mais longos, como hospedagem, enviamos atualizações e fotos. Durante banho e tosa, o atendimento acontece em área técnica por segurança e higiene — mas você é informado sobre tudo o que foi feito na entrega.",
  },
];

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#D8CFB8]">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-4 py-5 text-left sm:py-6"
      >
        <span className="font-display text-[1.1rem] font-semibold leading-snug text-[#1E3225] sm:text-[1.25rem]">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#5E7A5C]/40 text-[#2F4A37] transition-colors group-hover:border-[#C2693C] group-hover:text-[#C2693C]"
        >
          <Plus size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-[14.5px] leading-relaxed text-[#3C4A3E]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#F4EEE0] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16 lg:gap-24">
          {/* Left — heading */}
          <div className="md:sticky md:top-28 md:self-start">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5 }}
              className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#C2693C]"
            >
              Dúvidas frequentes
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 font-display text-[2.1rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#1E3225] sm:text-[2.6rem]"
            >
              Tudo o que você{" "}
              <span className="italic text-[#C2693C]">precisa saber</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#3C4A3E]"
            >
              Não encontrou a sua pergunta? Fale com a gente — respondemos com
              prazer e sem compromisso.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 flex items-center gap-2 rounded-2xl border border-[#D8CFB8] bg-[#FBF7EE] p-4 text-[#5E7A5C]"
            >
              <HelpCircle size={18} className="shrink-0" />
              <span className="text-[13px]">
                Respostas gerais do segmento. Confirme detalhes específicos ao
                agendar.
              </span>
            </motion.div>
          </div>

          {/* Right — accordion */}
          <div className="border-t border-[#D8CFB8]">
            {FAQS.map((f, i) => (
              <Item
                key={i}
                q={f.q}
                a={f.a}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
