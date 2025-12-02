import { MODULES } from "@/lib/constants";

export default function Modules() {
  return (
    <section className="py-20 bg-white" id="modulos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">Conteudo Completo</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            O Que Voce Vai Aprender
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            12 modulos completos com mais de 100 aulas praticas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((module, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-xl border-l-4 transition-all hover:shadow-lg ${
                module.isBonus
                  ? "bg-gradient-to-br from-primary to-primary-light border-yellow-400"
                  : "bg-gray-100 border-primary hover:bg-white"
              }`}
            >
              {module.isBonus && (
                <span className="absolute top-3 right-3 px-2 py-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded uppercase">
                  Bonus Exclusivo
                </span>
              )}

              <span
                className={`text-3xl font-bold opacity-50 ${
                  module.isBonus ? "text-white" : "text-secondary"
                }`}
              >
                {module.number}
              </span>

              <h3
                className={`text-lg font-heading font-semibold mt-2 mb-3 ${
                  module.isBonus ? "text-white" : "text-gray-900"
                }`}
              >
                {module.title}
              </h3>

              <ul className="space-y-1">
                {module.items.map((item, i) => (
                  <li
                    key={i}
                    className={`text-sm pl-4 relative ${
                      module.isBonus ? "text-white/90" : "text-gray-600"
                    }`}
                  >
                    <span
                      className={`absolute left-0 ${
                        module.isBonus ? "text-yellow-400" : "text-primary"
                      }`}
                    >
                      &gt;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
