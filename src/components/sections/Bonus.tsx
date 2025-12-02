const bonuses = [
  {
    icon: "&#127873;",
    value: "R$ 197",
    title: "E-book: Lista de Fornecedores",
    description:
      "Onde comprar materiais com ate 60% de desconto. Contatos exclusivos!",
  },
  {
    icon: "&#128241;",
    value: "R$ 297",
    title: "Templates Canva Prontos",
    description:
      "+50 artes editaveis para seu Instagram bombar. Stories, posts e destaques.",
  },
  {
    icon: "&#128221;",
    value: "R$ 147",
    title: "Planilha de Gestao",
    description:
      "Controle seus agendamentos, custos e lucros de forma profissional.",
  },
  {
    icon: "&#128172;",
    value: "R$ 497",
    title: "Mentoria em Grupo (1 Ano)",
    description:
      "Lives mensais ao vivo com a Rafa para tirar duvidas e receber feedback.",
  },
];

export default function Bonus() {
  return (
    <section className="py-20 gradient-hero" id="bonus">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">Exclusivo</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Bonus Especiais Para Voce
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Alem do curso completo, voce recebe esses presentes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {bonuses.map((bonus, index) => (
            <div
              key={index}
              className="p-6 bg-white/10 border border-white/20 rounded-xl text-center text-white hover:bg-white/15 hover:-translate-y-1 transition-all"
            >
              <div
                className="text-4xl mb-3"
                dangerouslySetInnerHTML={{ __html: bonus.icon }}
              />
              <div className="text-sm text-yellow-400 font-semibold mb-2">
                {bonus.value}
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">
                {bonus.title}
              </h3>
              <p className="text-sm text-gray-300">{bonus.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center text-white">
          <p>
            Valor total dos bonus:{" "}
            <span className="line-through text-gray-400">R$ 1.138,00</span>
          </p>
          <p className="text-xl text-yellow-400">
            Voce leva <strong>GRATIS</strong> ao se inscrever hoje!
          </p>
        </div>
      </div>
    </section>
  );
}
