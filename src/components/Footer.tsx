const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg font-semibold text-foreground">
          AB Havens<span className="text-primary">.</span>
        </span>
        <span className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()} AB Havens Real Estate. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
