import { COURSE_PRICE, COURSE_OLD_PRICE, COURSE_INSTALLMENTS, BUY_LINK } from "@/lib/constants";

const includes = [
  "12 Modulos Completos (+100 aulas)",
  "+50 Estilos de Trancas",
  "Certificado Profissional",
  "Acesso Vitalicio",
  "Comunidade VIP no Telegram",
  "Bonus: E-book Fornecedores (R$ 197)",
  "Bonus: Templates Canva (R$ 297)",
  "Bonus: Planilha Gestao (R$ 147)",
  "Bonus: Mentoria 1 Ano (R$ 497)",
];

export default function Pricing() {
  return (
    <section className="py-20 gradient-hero" id="inscricao">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">Oferta Especial</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Comece Sua Transformacao Agora
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Vagas limitadas para manter a qualidade do suporte
          </p>
        </div>

        <div className="max-w-lg mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-primary to-primary-light text-center text-white">
            <h3 className="text-2xl font-heading font-bold">
              Trancas Academy Completo
            </h3>
            <p className="opacity-90">Acesso vitalicio a todo o conteudo</p>
          </div>

          {/* Includes */}
          <div className="p-6">
            <ul className="space-y-3">
              {includes.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">&#10003;</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <div className="p-6 bg-gray-100 text-center">
            <div className="mb-2">
              <span className="text-gray-500">De </span>
              <span className="text-gray-400 line-through text-lg">
                R$ {COURSE_OLD_PRICE}
              </span>
            </div>
            <div>
              <span className="block text-gray-600 mb-1">Por apenas</span>
              <div className="flex items-start justify-center gap-1 mb-1">
                <span className="text-xl font-semibold text-primary mt-2">
                  R$
                </span>
                <span className="text-6xl font-bold text-primary leading-none">
                  {COURSE_PRICE}
                </span>
              </div>
              <span className="text-gray-600 text-sm">{COURSE_INSTALLMENTS}</span>
            </div>
          </div>

          {/* CTA */}
          <div className="p-6 text-center">
            <a
              href={BUY_LINK}
              className="block w-full btn btn-primary btn-xl animate-pulse-custom mb-4"
            >
              Quero Garantir Minha Vaga Agora
            </a>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <span>&#128274; Compra 100% Segura</span>
              <span>&#128179; PIX, Cartao ou Boleto</span>
            </div>
          </div>

          {/* Urgency */}
          <div className="px-6 pb-6 text-center">
            <p className="text-red-500 font-semibold">
              &#9888; Restam poucas vagas para essa turma!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
