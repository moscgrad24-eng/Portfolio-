export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 mt-16">
            <span className="text-text-primary">Sidharth</span>{" "}
            <span className="text-blue-primary">Sajeev</span>
          </h1>
          <p className="text-xl sm:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
            MBBS Graduate | Medical Professional | Sports Enthusiast
          </p>
          <p className="text-lg text-text-secondary mb-12 max-w-4xl mx-auto leading-relaxed">
            Dedicated MBBS graduate with clinical expertise and leadership experience. 
            Aspiring to advance in surgical specialization and radiology while serving healthcare communities with sincerity and excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("about")}
              className="bg-blue-primary hover:bg-blue-light text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg"
            >
              Learn More
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="border border-blue-primary text-blue-primary hover:bg-blue-primary hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
