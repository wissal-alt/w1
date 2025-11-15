function Collections() {
  const collections = [
    {
      name: 'Living Room',
      image: 'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Sofas, chairs, and tables that anchor your living space with elegance'
    },
    {
      name: 'Dining',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Tables and seating crafted for gathering, sharing, and creating memories'
    },
    {
      name: 'Bedroom',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Beds and wardrobes designed for rest, comfort, and peaceful mornings'
    },
    {
      name: 'Outdoor',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Weather-resistant pieces that bring indoor luxury to your outdoor spaces'
    }
  ];

  return (
    <section id="collections" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2
            className="text-5xl text-stone-800 mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Curated with Care
          </h2>
          <p
            className="text-xl text-stone-600 max-w-3xl mx-auto"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Thoughtfully selected pieces that reflect warmth, craftsmanship, and quiet elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.name}
              className="group cursor-pointer overflow-hidden"
            >
              <div className="relative h-80 mb-4 overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-stone-900/40 transition-colors duration-300" />
              </div>
              <h3
                className="text-2xl text-stone-800 mb-2"
                style={{ fontFamily: "'DM Serif Text', serif" }}
              >
                {collection.name}
              </h3>
              <p
                className="text-stone-600 leading-relaxed"
                style={{ fontFamily: "'Radley', serif" }}
              >
                {collection.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Collections;
