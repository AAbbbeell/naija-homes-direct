import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import { MapPin } from "lucide-react";

const properties = [
  {
    image: property1,
    title: "The Azure Apartments",
    location: "Victoria Island, Lagos",
    price: "₦185,000,000",
    beds: 4,
    baths: 3,
  },
  {
    image: property2,
    title: "Palm Villa Estate",
    location: "Lekki Phase 1, Lagos",
    price: "₦320,000,000",
    beds: 5,
    baths: 4,
  },
  {
    image: property3,
    title: "Meridian Townhouse",
    location: "Maitama, Abuja",
    price: "₦145,000,000",
    beds: 3,
    baths: 3,
  },
];

const Properties = () => {
  return (
    <section id="properties" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mb-3">
          Featured Listings
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
          Exclusive Properties
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {properties.map((p, idx) => (
            <div key={p.title} className="group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="overflow-hidden rounded-sm">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                  <MapPin size={14} />
                  <span className="font-body text-sm">{p.location}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-display text-lg font-semibold text-primary group-hover:scale-110 transform transition-transform">
                    {p.price}
                  </span>
                  <span className="font-body text-xs text-muted-foreground">
                    {p.beds} Beds · {p.baths} Baths
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
