import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border dark:bg-background/90 transition-colors duration-300">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a href="#" className="font-display text-xl font-semibold tracking-tight text-foreground animate-fade-in-down">
          AB Havens<span className="text-primary">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["Properties", "About", "Contact"].map((item, idx) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors animate-fade-in-up"
              style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-body font-medium bg-primary text-primary-foreground px-5 py-2 rounded-sm hover:opacity-90 transition-opacity animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Get Started
          </a>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <ThemeToggle />
          </div>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="md:hidden text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-4 flex flex-col gap-3 animate-fade-in-down">
          {["Properties", "About", "Contact"].map((item, idx) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors py-1 animate-fade-in-up"
              style={{ animationDelay: `${(idx + 1) * 0.05}s` }}
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
