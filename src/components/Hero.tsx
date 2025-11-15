function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          filter: 'brightness(0.7)'
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <div className="flex flex-col items-center justify-center h-screen">
          <div className="mb-16"></div>
          <p
            className="text-white text-2xl md:text-3xl leading-relaxed max-w-3xl"
            style={{ fontFamily: "'Radley', serif" }}
          >
            Crafting timeless furniture in Jepara since decades. Every piece tells a story of human touch and devotion
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
