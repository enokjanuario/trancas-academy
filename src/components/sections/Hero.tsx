export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center gradient-hero pt-20 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='1' fill='rgba(212,165,116,0.3)'/%3E%3C/svg%3E")`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-2 bg-yellow-500/20 text-yellow-400 text-sm font-semibold rounded-full border border-yellow-500 mb-6">
              Vagas Limitadas - Turma 2024
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Transforme Sua Paixao por{" "}
              <span className="text-secondary">Trancas</span> em Uma Profissao
              Lucrativa
            </h1>

            <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
              Aprenda do zero ao avancado com o metodo exclusivo da especialista{" "}
              <strong>Rafaela Santos</strong>. Mais de{" "}
              <strong>3.000 alunas</strong> ja transformaram suas vidas com
              nosso curso.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <div className="flex items-center gap-2 text-white text-sm">
                <span className="text-yellow-400 font-bold">&#10003;</span>
                Certificado Reconhecido
              </div>
              <div className="flex items-center gap-2 text-white text-sm">
                <span className="text-yellow-400 font-bold">&#10003;</span>
                Acesso Vitalicio
              </div>
              <div className="flex items-center gap-2 text-white text-sm">
                <span className="text-yellow-400 font-bold">&#10003;</span>
                Suporte Exclusivo
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-3">
              <a
                href="#inscricao"
                className="btn btn-primary btn-xl animate-pulse-custom"
              >
                Quero Comecar Agora
                <span>&rarr;</span>
              </a>
              <p className="text-gray-400 text-sm">
                7 dias de garantia incondicional
              </p>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="w-full max-w-md mx-auto h-[500px] bg-gradient-to-br from-secondary to-primary rounded-2xl flex flex-col items-center justify-center text-white">
                <span className="text-xl font-semibold">
                  Imagem da Especialista
                </span>
                <span className="text-sm opacity-80">Rafaela Santos</span>
              </div>

              {/* Stats Card */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-4 bg-white p-5 rounded-xl shadow-2xl">
                <div className="text-center px-4 border-r border-gray-200">
                  <span className="block text-2xl font-bold text-primary">
                    3.000+
                  </span>
                  <span className="text-xs text-gray-600 uppercase">
                    Alunas
                  </span>
                </div>
                <div className="text-center px-4">
                  <span className="block text-2xl font-bold text-primary">
                    15
                  </span>
                  <span className="text-xs text-gray-600 uppercase">
                    Anos Exp.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
