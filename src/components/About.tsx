function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2
            className="text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Who We Are
          </h2>
          <p
            className="text-xl text-stone-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Guided by honesty and tradition, we create furniture that honors both craft and home.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.pexels.com/photos/1094767/pexels-photo-1094767.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Craftsman at work"
              className="w-full h-auto object-cover shadow-2xl"
            />
          </div>

          <div className="space-y-6">
            <p
              className="text-lg text-stone-700 leading-relaxed"
              style={{ fontFamily: "'Radley', serif" }}
            >
              For generations, PGD Wooden House has been rooted in the heart of Jepara, Indonesia's legendary center of woodworking excellence. Our journey began with a simple belief: that furniture should be more than functional, it should carry the warmth of human hands and the soul of natural materials.
            </p>
            <p
              className="text-lg text-stone-700 leading-relaxed"
              style={{ fontFamily: "'Radley', serif" }}
            >
              Every piece that leaves our workshop is shaped by master craftsmen who learned their trade through years of dedication. We select only the finest teak, mahogany, and rosewood, respecting each tree's journey from forest to home. Our commitment to traditional joinery techniques ensures that every chair, table, and cabinet will serve families for generations.
            </p>
            <p
              className="text-lg text-stone-700 leading-relaxed"
              style={{ fontFamily: "'Radley', serif" }}
            >
              We work slowly, intentionally, and honestly. No shortcuts, no compromises. Just wood, skill, time, and a deep respect for the craft that has sustained our community for centuries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
