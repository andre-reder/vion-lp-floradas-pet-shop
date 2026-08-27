import { Leaf, MessageCircle, Phone, Camera, MapPin, ArrowUp } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5512982252022";
const FACEBOOK_URL = "https://www.facebook.com/1595809503777922";

const NAV = [
  { id: "#manifesto", label: "Manifesto" },
  { id: "#servicos", label: "Serviços" },
  { id: "#diferenciais", label: "Diferenciais" },
  { id: "#processo", label: "Processo" },
  { id: "#ambiente", label: "Ambiente" },
  { id: "#depoimentos", label: "Depoimentos" },
  { id: "#faq", label: "Dúvidas" },
  { id: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#243027] text-[#F4EEE0]">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 -top-20 h-[300px] w-[300px] rounded-full bg-[#5E7A5C]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr] md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F4A37] text-[#F4EEE0]">
                <Leaf size={18} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-[1.5rem] font-semibold tracking-tight">
                  Floradas
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8BA888]">
                  Pet Shop
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-[#F4EEE0]/70">
              Um pet shop em São José dos Campos onde cada animal é tratado
              como quem cuida de um jardim — com paciência, observação e carinho
              de verdade.
            </p>
            <p className="mt-5 font-display text-lg italic text-[#D9A679]">
              "Cuidar é cultivar."
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8BA888]">
              Navegação
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={n.id}
                    className="text-[14px] text-[#F4EEE0]/75 transition-colors hover:text-[#D9A679]"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8BA888]">
              Contato
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[14px] text-[#F4EEE0]/85 transition-colors hover:text-[#D9A679]"
                >
                  <MessageCircle size={16} className="text-[#D9A679]" />
                  WhatsApp (12) 98225-2022
                </a>
              </li>
              <li>
                <a
                  href="tel:+5512982252022"
                  className="group flex items-center gap-3 text-[14px] text-[#F4EEE0]/85 transition-colors hover:text-[#D9A679]"
                >
                  <Phone size={16} className="text-[#D9A679]" />
                  (12) 98225-2022
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[14px] text-[#F4EEE0]/85 transition-colors hover:text-[#D9A679]"
                >
                  <Camera size={16} className="text-[#D9A679]" />
                  Facebook
                </a>
              </li>
              <li className="flex items-center gap-3 text-[14px] text-[#F4EEE0]/85">
                <MapPin size={16} className="text-[#D9A679]" />
                São José dos Campos — SP
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#3C5A45] pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] text-[#F4EEE0]/55">
            © {new Date().getFullYear()} Floradas Pet Shop. Página conceitual
            autoral — conteúdo ilustrativo.
          </p>
          <a
            href="#top"
            className="group flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#F4EEE0]/70 transition-colors hover:text-[#D9A679]"
          >
            Voltar ao topo
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#3C5A45] transition-colors group-hover:border-[#D9A679]">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
