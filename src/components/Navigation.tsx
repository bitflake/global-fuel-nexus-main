import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToContact } from "@/lib/scrollToContact";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50 shadow-corporate">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-gold rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
            </div>
            <span className="font-bold text-lg text-primary">Gidor Royale</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = item.href.startsWith("/#")
                ? location.pathname === "/" &&
                  location.hash === item.href.substring(1)
                : location.pathname === item.href;

              return item.href.startsWith("/#") ? (
                <a
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-corporate relative pb-1 ${
                    isActive
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gradient-gold"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`font-medium transition-corporate relative pb-1 ${
                    isActive
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gradient-gold"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Emergency Hotline & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-electric" />
              <span className="text-muted-foreground">24/7:</span>
              <span className="font-semibold text-foreground">
                +1 (555) 123-FUEL
              </span>
            </div>
            <Button variant="hero" size="sm" onClick={scrollToContact}>
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => {
                const isActive = item.href.startsWith("/#")
                  ? location.pathname === "/" &&
                    location.hash === item.href.substring(1)
                  : location.pathname === item.href;

                return item.href.startsWith("/#") ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`font-medium px-4 py-2 transition-corporate block ${
                      isActive
                        ? "text-primary bg-primary/10 border-l-2 border-primary"
                        : "text-foreground hover:text-primary hover:bg-primary/5"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`font-medium px-4 py-2 transition-corporate block ${
                      isActive
                        ? "text-primary bg-primary/10 border-l-2 border-primary"
                        : "text-foreground hover:text-primary hover:bg-primary/5"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="px-4 pt-4 border-t border-border">
                <div className="flex items-center space-x-2 text-sm mb-3">
                  <Phone className="w-4 h-4 text-electric" />
                  <span className="text-muted-foreground">24/7:</span>
                  <span className="font-semibold">+1 (555) 123-FUEL</span>
                </div>
                <Button
                  variant="hero"
                  className="w-full"
                  onClick={scrollToContact}
                >
                  Get Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
