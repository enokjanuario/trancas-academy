const painPoints = [
  {
    icon: "&#128542;",
    title: "Quer uma renda extra mas nao sabe por onde comecar?",
    description:
      "Sente que tem habilidade manual mas nao sabe como transforma-la em dinheiro",
  },
  {
    icon: "&#128548;",
    title: "Tem medo de nao conseguir aprender as tecnicas?",
    description:
      "Acha que fazer trancas profissionais e muito dificil ou que precisa de dom",
  },
  {
    icon: "&#128553;",
    title: "Ja tentou aprender sozinha mas desistiu?",
    description:
      "Videos soltos no YouTube nao ensinam do jeito certo e voce se frustra",
  },
  {
    icon: "&#128546;",
    title: "Quer sair do emprego mas tem medo de arriscar?",
    description: "Sonha em ter seu proprio negocio mas nao sabe se vai dar certo",
  },
];

export default function Pain() {
  return (
    <section className="py-20 bg-white" id="problema">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
            Voce Se Identifica Com Alguma Dessas Situacoes?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {painPoints.map((pain, index) => (
            <div
              key={index}
              className="p-6 bg-gray-100 rounded-xl text-center hover:-translate-y-1 transition-transform"
            >
              <div
                className="text-4xl mb-4"
                dangerouslySetInnerHTML={{ __html: pain.icon }}
              />
              <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">
                {pain.title}
              </h3>
              <p className="text-gray-600 text-sm">{pain.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xl text-primary">
            Se voce disse SIM para qualquer uma dessas perguntas, o{" "}
            <strong>Trancas Academy</strong> foi feito para voce!
          </p>
        </div>
      </div>
    </section>
  );
}
