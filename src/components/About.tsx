import { Shield, Home, Handshake } from "lucide-react";

const values = [
  { icon: Shield, title: "Trusted", desc: "Over 15 years of experience in Nigerian real estate." },
  { icon: Home, title: "Curated", desc: "Every property is hand-picked and thoroughly vetted." },
  { icon: Handshake, title: "Seamless", desc: "End-to-end support from viewing to keys in hand." },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl animate-fade-in-up">
          <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-3">
            About Us
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
            Building Trust, <br />Delivering Homes
          </h2>
          <p className="font-body text-base text-muted-foreground mt-4 leading-relaxed">
            Havens is a premium real estate firm dedicated to connecting Nigerians 
            with exceptional homes. We believe finding the right property should be 
            simple, transparent, and rewarding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {values.map((v, idx) => (
            <div key={v.title} className="flex flex-col gap-3 animate-fade-in-up hover:scale-105 transform transition-transform duration-300" style={{ animationDelay: `${idx * 0.1}s` }}>
              <v.icon size={28} className="text-primary group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <h3 className="font-display text-xl font-medium text-foreground">{v.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
