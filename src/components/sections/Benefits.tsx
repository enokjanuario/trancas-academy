const benefits = [
  {
    icon: "&#128176;",
    title: "Renda de R$ 3.000 a R$ 10.000/mes",
    description:
      "Nossas alunas faturam em media esse valor trabalhando de casa ou em saloes parceiros",
  },
  {
    icon: "&#128197;",
    title: "Horario Flexivel",
    description:
      "Trabalhe quando quiser, de onde quiser. Voce e sua propria chefe!",
  },
  {
    icon: "&#127891;",
    title: "Do Zero ao Profissional",
    description:
      "Mesmo que nunca tenha feito uma tranca, voce vai aprender tudo passo a passo",
  },
  {
    icon: "&#128218;",
    title: "+50 Estilos de Trancas",
    description:
      "Box braids, nagos, twist, goddess locs, knotless e muito mais",
  },
  {
    icon: "&#128172;",
    title: "Comunidade VIP",
    description:
      "Grupo exclusivo com suporte direto da Rafaela e troca de experiencias",
  },
  {
    icon: "&#127942;",
    title: "Certificado Profissional",
    description: "Certificado reconhecido para voce se destacar no mercado",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 bg-gray-100" id="beneficios">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">
            Por que escolher o Trancas Academy?
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            O Que Voce Vai Conquistar Com Esse Curso
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Muito mais do que tecnicas - uma transformacao completa na sua vida
            profissional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow-md text-center hover:-translate-y-2 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center">
                <span
                  className="text-2xl grayscale brightness-[10]"
                  dangerouslySetInnerHTML={{ __html: benefit.icon }}
                />
              </div>
              <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
