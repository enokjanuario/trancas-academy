"use client";

import { useState } from "react";
import { FAQS, WHATSAPP_LINK } from "@/lib/constants";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">Duvidas Frequentes</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
            Perguntas e Respostas
          </h2>
        </div>

        <div className="space-y-0 mb-8">
          {FAQS.map((faq, index) => (
            <div key={index} className="border-b border-gray-200">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center py-5 text-left"
              >
                <span className="text-lg font-medium text-gray-900 hover:text-primary transition-colors pr-4">
                  {faq.question}
                </span>
                <span
                  className={`text-2xl text-primary transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 pb-5" : "max-h-0"
                }`}
              >
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-gray-600 mb-4">Ainda tem duvidas?</p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Fale Conosco no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
