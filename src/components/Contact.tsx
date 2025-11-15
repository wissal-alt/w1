import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2
            className="text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Let's Connect
          </h2>
          <p
            className="text-xl text-stone-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Reach out anytime, we're here to listen, advise, and bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone-800 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3
                  className="text-xl text-stone-800 mb-2"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  Workshop & Showroom
                </h3>
                <p
                  className="text-stone-600 leading-relaxed"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  Jl. Raya Kudus-Jepara Km 15<br />
                  Jepara, Central Java 59419<br />
                  Indonesia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone-800 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3
                  className="text-xl text-stone-800 mb-2"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  Phone
                </h3>
                <p
                  className="text-stone-600 leading-relaxed"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  +62 291 123 4567<br />
                  Monday - Saturday: 8:00 AM - 6:00 PM WIB
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone-800 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3
                  className="text-xl text-stone-800 mb-2"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  Email
                </h3>
                <p
                  className="text-stone-600 leading-relaxed"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  info@pgdwoodenhouse.com<br />
                  custom@pgdwoodenhouse.com
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 shadow-xl">
            <h3
              className="text-2xl text-stone-800 mb-6"
              style={{ fontFamily: "'DM Serif Text', serif" }}
            >
              Send Us a Message
            </h3>
            <form className="space-y-5">
              <div>
                <label
                  className="block text-stone-700 mb-2"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-600"
                  style={{ fontFamily: "'Radley', serif" }}
                />
              </div>
              <div>
                <label
                  className="block text-stone-700 mb-2"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-600"
                  style={{ fontFamily: "'Radley', serif" }}
                />
              </div>
              <div>
                <label
                  className="block text-stone-700 mb-2"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-600"
                  style={{ fontFamily: "'Radley', serif" }}
                />
              </div>
              <div>
                <label
                  className="block text-stone-700 mb-2"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  Your Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-600 resize-none"
                  style={{ fontFamily: "'Radley', serif" }}
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors"
                style={{ fontFamily: "'Radley', serif" }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-16 text-center border-t border-stone-300 pt-8">
        <p
          className="text-stone-600"
          style={{ fontFamily: "'Radley', serif" }}
        >
          &copy; 2024 PGD Wooden House. Handcrafted with devotion in Jepara, Indonesia.
        </p>
      </div>
    </section>
  );
}

export default Contact;
