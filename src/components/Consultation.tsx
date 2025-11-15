import { Calendar, MessageCircle, Ruler } from 'lucide-react';

function Consultation() {
  const services = [
    {
      icon: Calendar,
      title: 'Schedule a Visit',
      description: 'Visit our workshop in Jepara to see our craftsmen at work and feel the quality of our materials firsthand'
    },
    {
      icon: MessageCircle,
      title: 'Virtual Consultation',
      description: 'Connect with our design team via video call to discuss your needs, space, and preferences from anywhere'
    },
    {
      icon: Ruler,
      title: 'Custom Design Service',
      description: 'Work with our designers to create bespoke pieces tailored exactly to your vision and measurements'
    }
  ];

  return (
    <section id="consultation" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2
            className="text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Guidance You Can Trust
          </h2>
          <p
            className="text-xl text-stone-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Personalized support to help you choose the right piece with confidence and clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-stone-800 text-white mb-6 group-hover:bg-stone-700 transition-colors">
                  <Icon className="w-10 h-10" />
                </div>
                <h3
                  className="text-2xl text-stone-800 mb-4"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-stone-600 leading-relaxed"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button
            className="px-12 py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors text-lg"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
}

export default Consultation;
