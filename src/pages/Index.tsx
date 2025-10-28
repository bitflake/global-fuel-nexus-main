import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TrustBadges from "@/components/TrustBadges";
import MarketInsights from "@/components/MarketInsights";
import ProductPortfolio from "@/components/ProductPortfolio";
import Testimonials from "@/components/Testimonials";
import GlobalReach from "@/components/GlobalReach";
import Contact from "@/components/Contact";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Linkedin, Twitter, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <Services />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Market Insights */}
      <MarketInsights />

      {/* Product Portfolio */}
      <ProductPortfolio />

      {/* Testimonials */}
      <Testimonials />

      {/* Global Reach */}
      <GlobalReach />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 bg-primary rounded-full"></div>
                </div>
                <span className="text-2xl font-bold">Gidor Royale</span>
              </div>
              <p className="text-primary-foreground/80 mb-6 max-w-md leading-relaxed">
                Your trusted partner in global petroleum trading. Connecting
                buyers and sellers worldwide with 20+ years of expertise and
                24/7 professional support.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground hover:bg-primary-light"
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground hover:bg-primary-light"
                >
                  <Twitter className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#services"
                    className="text-primary-foreground/80 hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    className="text-primary-foreground/80 hover:text-white transition-colors"
                  >
                    Products
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-primary-foreground/80 hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-primary-foreground/80 hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-primary-foreground/80 hover:text-white transition-colors"
                  >
                    Client Portal
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gold" />
                  <div>
                    <div className="text-sm text-primary-foreground/70">
                      24/7 Hotline
                    </div>
                    <div className="font-semibold">+1 (555) 123-FUEL</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-gold mt-1" />
                  <div>
                    <div className="text-sm text-primary-foreground/70">
                      Email
                    </div>
                    <div>trading@gidorroyal.com</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-gold mt-1" />
                  <div>
                    <div className="text-sm text-primary-foreground/70">
                      Address
                    </div>
                    <div>
                      1250 Energy Plaza
                      <br />
                      Houston, TX 77002
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-primary-light mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-primary-foreground/70 text-sm mb-4 md:mb-0">
                © 2024 Gidor Royale. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm">
                <a
                  href="#"
                  className="text-primary-foreground/70 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-primary-foreground/70 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-primary-foreground/70 hover:text-white transition-colors"
                >
                  Compliance
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          variant="hero"
          size="icon"
          className="fixed bottom-6 right-6 z-50 rounded-full shadow-electric-glow"
        >
          <ArrowUp className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
};

export default Index;
