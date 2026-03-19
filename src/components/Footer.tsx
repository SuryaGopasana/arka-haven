const Footer = () => {
  return (
    <footer className="bg-foreground text-background/70 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">A</span>
            </div>
            <span className="font-display text-lg font-semibold text-background">Arkaa Scapes</span>
          </div>
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Arkaa Scapes. All rights reserved. Building sustainably in Bangalore.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
