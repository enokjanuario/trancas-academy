import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="py-20 gradient-hero" id="depoimentos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">Historias Reais</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            O Que Nossas Alunas Dizem
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Veja as transformacoes de quem ja passou pelo Trancas Academy
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="text-yellow-400 mb-3 tracking-wider">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>

              <p className="text-gray-700 italic mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-semibold">
                  {testimonial.initials}
                </div>
                <div>
                  <span className="block font-semibold text-gray-900">
                    {testimonial.name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {testimonial.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
