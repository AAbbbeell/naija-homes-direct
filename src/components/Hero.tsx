import heroImg from "@/assets/hero-property.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end pb-20 pt-32">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury estate in Lagos, Nigeria"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Premium Real Estate in Nigeria
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-primary-foreground leading-[1.1] max-w-3xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Find Your <br />
          Perfect Home
        </h1>
        <p className="font-body text-base md:text-lg text-primary-foreground/80 mt-6 max-w-lg leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          Curated luxury properties across Lagos, Abuja, and Port Harcourt — 
          designed for modern living.
        </p>
        <a
          href="#properties"
          className="inline-block mt-8 bg-primary text-primary-foreground font-body text-sm font-medium px-8 py-3.5 rounded-sm hover:opacity-90 transition-opacity hover:scale-105 transform animate-fade-in-up" style={{ animationDelay: "0.4s" }}
        >
          View Properties
        </a>
      </div>
    </section>
  );
};

export default Hero;
