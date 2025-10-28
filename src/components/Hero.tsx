import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Globe } from "lucide-react";
import heroImage from "@/assets/hero-refinery.jpg";
import executiveHandshake from "@/assets/executive-handshake.jpg";
import { scrollToContact } from "@/lib/scrollToContact";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Trust Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/20">
            <Shield className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium">
              20+ Years Trusted by Fortune 500 Companies
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Trusted Partner in{" "}
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Global Petroleum Trading
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Connecting buyers and sellers worldwide with 24/7 expert brokerage
            services for crude oil, refined products, and specialty fuels
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="hero"
              size="xl"
              className="group"
              onClick={scrollToContact}
            >
              Get Instant Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline_gold" size="xl" onClick={scrollToContact}>
              Contact Our Experts
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <Clock className="w-6 h-6 text-electric" />
              <div>
                <div className="font-semibold">24/7 Support</div>
                <div className="text-sm text-gray-300">Global Operations</div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <Globe className="w-6 h-6 text-gold" />
              <div>
                <div className="font-semibold">50+ Countries</div>
                <div className="text-sm text-gray-300">Worldwide Reach</div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3 bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
              <Shield className="w-6 h-6 text-electric" />
              <div>
                <div className="font-semibold">ISO Certified</div>
                <div className="text-sm text-gray-300">Quality Assured</div>
              </div>
            </div>
          </div>

          {/* Partnership Trust Visual */}
          <div className="mt-12 relative">
            <div className="flex justify-center">
              <div className="relative">
                <img
                  src={executiveHandshake}
                  alt="Professional handshake between petroleum industry executives"
                  className="w-96 h-64 object-cover rounded-2xl border-2 border-white/20 shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent rounded-2xl flex items-end">
                  <div className="p-6 text-white w-full text-center">
                    <p className="text-lg font-semibold">
                      Building Trust Through Partnership
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
