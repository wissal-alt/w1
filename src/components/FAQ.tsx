import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What types of wood do you use?',
      answer: 'We primarily work with premium Indonesian teak, mahogany, and rosewood. Each wood species is carefully selected for its durability, beauty, and suitability to specific furniture types. All our wood is sourced from certified sustainable forests.'
    },
    {
      question: 'How long does custom furniture take to create?',
      answer: 'Custom pieces typically require 8-12 weeks from design approval to delivery. This includes wood selection, crafting, finishing, and quality inspection. Rush orders may be accommodated depending on workshop capacity.'
    },
    {
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship worldwide. We have extensive experience in international logistics and work with trusted partners to ensure your furniture arrives safely. Shipping costs and timelines vary by destination.'
    },
    {
      question: 'What kind of maintenance do your pieces require?',
      answer: 'Our furniture is finished with high-quality oils and lacquers for lasting protection. We recommend dusting regularly and applying wood oil annually. Detailed care instructions are provided with every piece.'
    },
    {
      question: 'Can I customize dimensions or designs?',
      answer: 'Absolutely. Customization is one of our specialties. You can modify dimensions, wood types, finishes, and design elements. Our team will work closely with you to bring your vision to life while maintaining structural integrity.'
    },
    {
      question: 'What is your warranty policy?',
      answer: 'We offer a 5-year warranty covering craftsmanship defects and structural issues. This reflects our confidence in the quality of our work. Normal wear and tear or damage from misuse is not covered.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-stone-50">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2
            className="text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Here to Help
          </h2>
          <p
            className="text-xl text-stone-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Clear, honest answers to support every step of your journey with us.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-stone-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors"
              >
                <span
                  className="text-xl text-stone-800"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-stone-600 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-6 pt-0">
                  <p
                    className="text-stone-700 leading-relaxed"
                    style={{ fontFamily: "'Radley', serif" }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
