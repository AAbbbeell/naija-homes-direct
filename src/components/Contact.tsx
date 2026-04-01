import { Phone, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="animate-fade-in-up">
            <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-3">
              Get in Touch
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Let's Find Your <br />Next Property
            </h2>
            <div className="flex flex-col gap-4 mt-8">
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">
                <Phone size={18} className="text-primary" />
                <span className="font-body text-sm">+234 804 387 1768</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">
                <Mail size={18} className="text-primary" />
                <span className="font-body text-sm">hello@abhavens.ng</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground hover:translate-x-1 transition-all cursor-pointer">
                <MapPin size={18} className="text-primary" />
                <span className="font-body text-sm">12 Admiralty Way, Lekki, Lagos</span>
              </div>
            </div>
          </div>

          <form className="flex flex-col gap-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }} onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Full Name"
              className="font-body text-sm bg-card border border-border rounded-sm px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all hover:border-primary"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="font-body text-sm bg-card border border-border rounded-sm px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all hover:border-primary"
            />
            <textarea
              rows={4}
              placeholder="Tell us what you're looking for..."
              className="font-body text-sm bg-card border border-border rounded-sm px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none transition-all hover:border-primary"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground font-body text-sm font-medium px-6 py-3 rounded-sm hover:opacity-90 hover:scale-105 transition-all self-start"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
