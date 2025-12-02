export default function About() {
  return (
    <section className="py-20 bg-gray-100" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md h-[500px] bg-gradient-to-br from-secondary to-primary rounded-2xl flex flex-col items-center justify-center text-white">
              <span className="text-xl font-semibold">Foto Profissional</span>
              <span className="text-sm opacity-80">Rafaela Santos</span>
            </div>
            <div className="absolute bottom-5 right-5 bg-primary text-white p-5 rounded-xl text-center">
              <span className="block text-3xl font-bold">15</span>
              <span className="text-xs uppercase">Anos de Experiencia</span>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="section-badge">Sua Mentora</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
              Conheca Rafaela Santos
            </h2>

            <div className="space-y-4 text-gray-700 mb-8">
              <p>
                <strong>Oi, eu sou a Rafa!</strong> E ha 15 anos eu respiro
                trancas. Mas nem sempre foi assim...
              </p>
              <p>
                Eu comecei fazendo trancas na minha comunidade, em Recife,
                cobrando R$ 20 por cabeca. Ninguem acreditava que eu poderia
                viver disso. Minha familia queria que eu arrumasse um
                &quot;emprego de verdade&quot;.
              </p>
              <p>
                Mas eu <strong>insisti</strong>. Estudei cada tecnica, fiz
                centenas de cabecas, errei muito e aprendi com cada erro. Hoje,
                atendo celebridades, ja fui capa de revista, e formei mais de{" "}
                <strong>3.000 alunas</strong> pelo Brasil todo.
              </p>
              <p>
                Criei o <strong>Trancas Academy</strong> para compartilhar tudo
                o que aprendi nesses 15 anos. Meu sonho e que voce tambem
                conquiste sua <strong>independencia financeira</strong> fazendo
                o que ama.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "&#127942;", text: "Especialista em Trancas Afro" },
                { icon: "&#128240;", text: "Capa da Revista Cabelos & Cia" },
                { icon: "&#127775;", text: "+200k Seguidores no Instagram" },
                { icon: "&#128105;&#8205;&#127891;", text: "3.000+ Alunas Formadas" },
              ].map((credential, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-white rounded-lg"
                >
                  <span
                    className="text-xl"
                    dangerouslySetInnerHTML={{ __html: credential.icon }}
                  />
                  <span className="text-sm text-gray-700">{credential.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
