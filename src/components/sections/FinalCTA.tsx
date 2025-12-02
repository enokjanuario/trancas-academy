import { BUY_LINK } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
          Esta Pronta Para Mudar Sua Vida?
        </h2>

        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          Voce esta a um clique de iniciar sua jornada como trancista
          profissional. Nao deixe para depois o que pode transformar seu futuro
          HOJE.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-8 text-white">
          <span className="flex items-center gap-2">
            <span>&#10003;</span> Renda Extra
          </span>
          <span className="flex items-center gap-2">
            <span>&#10003;</span> Flexibilidade
          </span>
          <span className="flex items-center gap-2">
            <span>&#10003;</span> Independencia
          </span>
        </div>

        <a
          href={BUY_LINK}
          className="inline-flex items-center justify-center gap-2 px-12 py-4 text-xl font-semibold bg-white text-primary rounded-xl shadow-lg hover:bg-gray-100 transition-all animate-pulse-custom"
        >
          Sim, Quero Comecar Agora!
        </a>

        <p className="mt-6 text-white/70 text-sm">
          Aproveite antes que as vagas acabem!
        </p>
      </div>
    </section>
  );
}
