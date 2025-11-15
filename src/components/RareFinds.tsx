function RareFinds() {
  const rareFinds = [
    {
      name: 'Ancient Reclaimed Teak Panel',
      origin: 'Recovered from 19th century Javanese home',
      image: 'https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Century-old teak with rich patina and natural weathering'
    },
    {
      name: 'Hand-Carved Temple Door',
      origin: 'Rescued from abandoned temple in Central Java',
      image: 'https://images.pexels.com/photos/5864277/pexels-photo-5864277.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Intricate traditional motifs telling ancient stories'
    },
    {
      name: 'Live Edge Monolith',
      origin: 'Single-piece mahogany from sustainable forest',
      image: 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spectacular grain patterns preserved in natural form'
    }
  ];

  return (
    <section id="rare-finds" className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2
            className="text-5xl mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            From Hands to Art
          </h2>
          <p
            className="text-xl text-stone-300 max-w-4xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Where nature's raw beauty meets our hands' devotion, every grain shaped, every curve crafted, revealing the art and soul behind every PGD masterpiece.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {rareFinds.map((item) => (
            <div
              key={item.name}
              className="group overflow-hidden bg-stone-800"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent" />
              </div>
              <div className="p-6">
                <h3
                  className="text-2xl mb-2"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  {item.name}
                </h3>
                <p
                  className="text-sm text-stone-400 mb-3 italic"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  {item.origin}
                </p>
                <p
                  className="text-stone-300 leading-relaxed"
                  style={{ fontFamily: "'Radley', serif" }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p
            className="text-lg text-stone-400 mb-8"
            style={{ fontFamily: "'Radley', serif" }}
          >
            These extraordinary pieces are one-of-a-kind treasures. Once claimed, they become part of your family's legacy.
          </p>
          <button
            className="px-12 py-4 bg-white text-stone-900 hover:bg-stone-100 transition-colors text-lg"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Inquire About Rare Finds
          </button>
        </div>
      </div>
    </section>
  );
}

export default RareFinds;
