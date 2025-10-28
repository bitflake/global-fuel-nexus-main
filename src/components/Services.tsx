import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Fuel,
  Plane,
  Ship,
  Flame,
  Factory,
  Truck,
  ArrowRight,
} from "lucide-react";
import { scrollToContact } from "@/lib/scrollToContact";

const Services = () => {
  const services = [
    {
      icon: Fuel,
      title: "Petroleum Product Brokerage",
      description:
        "Expert facilitation of transactions for crude oil, refined products, and specialty fuels with global market access.",
      features: [
        "Crude Oil Trading",
        "Refined Products",
        "Quality Assurance",
        "Market Analysis",
      ],
    },
    {
      icon: Plane,
      title: "Aviation Fuel (A1 Jet Fuel)",
      description:
        "Premium aviation fuel sourcing for airlines and aviation companies worldwide with certified quality standards.",
      features: [
        "Jet A1 Fuel",
        "Airport Delivery",
        "Quality Certificates",
        "24/7 Supply Chain",
      ],
    },
    {
      icon: Ship,
      title: "Marine Fuel (EN590, D2, D6)",
      description:
        "Marine grade diesel and fuel oil for shipping and maritime operations with port logistics coordination.",
      features: [
        "Marine Gas Oil",
        "Fuel Oil",
        "Port Services",
        "Bunkering Solutions",
      ],
    },
    {
      icon: Flame,
      title: "LPG & Natural Gas",
      description:
        "Liquefied petroleum gas and natural gas solutions for industrial and residential applications worldwide.",
      features: [
        "LPG Trading",
        "Natural Gas",
        "Storage Solutions",
        "Distribution Network",
      ],
    },
    {
      icon: Factory,
      title: "Petrochemicals Trading",
      description:
        "Specialized brokerage for plastics, chemicals, and petrochemical derivatives with industry expertise.",
      features: [
        "Chemical Products",
        "Plastics Trading",
        "Derivative Products",
        "Technical Support",
      ],
    },
    {
      icon: Truck,
      title: "Logistics & Transportation",
      description:
        "End-to-end logistics coordination including shipping, storage, and delivery with global partnerships.",
      features: [
        "Global Shipping",
        "Storage Facilities",
        "Documentation",
        "Insurance Coverage",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            Comprehensive Petroleum Brokerage Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From crude oil to refined products, we connect global markets with
            expertise, reliability, and 24/7 professional support across all
            petroleum sectors.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-corporate transition-all duration-300 border-0 shadow-sm bg-card/80 backdrop-blur-sm hover:-translate-y-2"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-gradient-gold rounded-xl flex items-center justify-center mb-4 group-hover:shadow-gold-glow transition-all duration-300">
                  <service.icon className="w-8 h-8 text-gold-foreground" />
                </div>
                <CardTitle className="text-xl text-primary group-hover:text-primary-light transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-base mb-6 leading-relaxed">
                  {service.description}
                </CardDescription>

                {/* Features List */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center justify-center space-x-2 text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline_gold" size="sm" className="group">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-hero rounded-2xl p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Trading?
          </h3>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Join hundreds of satisfied clients worldwide. Get personalized
            service and competitive rates for all your petroleum trading needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="gold"
              size="xl"
              className="group"
              onClick={scrollToContact}
            >
              Request Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline_gold" size="xl" onClick={scrollToContact}>
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
