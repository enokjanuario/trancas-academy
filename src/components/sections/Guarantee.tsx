export default function Guarantee() {
  return (
    <section className="py-20 bg-white" id="garantia">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          {/* Badge */}
          <div className="flex-shrink-0 w-36 h-36 bg-gradient-to-br from-primary to-primary-light rounded-full flex flex-col items-center justify-center text-white shadow-xl">
            <span className="text-2xl">&#128274;</span>
            <span className="text-4xl font-bold">7</span>
            <span className="text-sm uppercase">DIAS</span>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
              Garantia Incondicional de 7 Dias
            </h2>

            <div className="space-y-3 text-gray-700">
              <p>
                Eu tenho tanta certeza de que voce vai amar o Trancas Academy
                que te dou <strong>7 dias de garantia incondicional</strong>.
              </p>
              <p>
                Se por qualquer motivo voce nao ficar satisfeita, basta enviar
                um email e devolvemos{" "}
                <strong>100% do seu investimento</strong>. Sem perguntas, sem
                burocracia.
              </p>
              <p className="text-lg text-primary font-semibold">
                O risco e TODO meu. A decisao e sua.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
