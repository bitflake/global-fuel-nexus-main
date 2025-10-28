import Navigation from "@/components/Navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Fuel,
  Plane,
  Ship,
  Flame,
  Factory,
  Truck,
  Clock,
  Shield,
  Globe,
  Award,
  Users,
  CheckCircle,
} from "lucide-react";
import heroImage from "@/assets/refinery-complex-aerial.jpg";
import supplyChainImage from "@/assets/global-supply-chain-infographic.jpg";
import { scrollToContact } from "@/lib/scrollToContact";

const Services = () => {
  const services = [
    {
      icon: Fuel,
      title: "Petroleum Product Brokerage",
      description:
        "Expert facilitation of transactions for crude oil, refined products, and specialty fuels",
      features: [
        "Crude oil sourcing and trading",
        "Refined petroleum products",
        "Specialty fuel solutions",
        "Price risk management",
        "Quality assurance protocols",
      ],
      image: "🛢️",
    },
    {
      icon: Plane,
      title: "Aviation Fuel (A1 Jet Fuel)",
      description:
        "Premium aviation fuel sourcing for airlines and aviation companies worldwide",
      features: [
        "Jet A1 fuel supply",
        "Airport delivery coordination",
        "Quality certification",
        "Emergency fuel services",
        "Long-term contracts",
      ],
      image: "✈️",
    },
    {
      icon: Ship,
      title: "Marine Fuel (EN590, D2, D6)",
      description:
        "Marine grade diesel and fuel oil for shipping and maritime operations",
      features: [
        "Bunker fuel supply",
        "Port delivery services",
        "Marine gas oil (MGO)",
        "Heavy fuel oil (HFO)",
        "Environmental compliance",
      ],
      image: "🚢",
    },
    {
      icon: Flame,
      title: "LPG & Natural Gas",
      description:
        "Liquefied petroleum gas and natural gas solutions for industrial and residential use",
      features: [
        "Propane and butane supply",
        "Industrial gas solutions",
        "Residential LPG delivery",
        "Natural gas trading",
        "Storage and handling",
      ],
      image: "🔥",
    },
    {
      icon: Factory,
      title: "Petrochemicals Trading",
      description:
        "Specialized brokerage for plastics, chemicals, and petrochemical derivatives",
      features: [
        "Polymer trading",
        "Chemical intermediates",
        "Specialty chemicals",
        "Feedstock supply",
        "Technical support",
      ],
      image: "🏭",
    },
    {
      icon: Truck,
      title: "Logistics & Transportation",
      description:
        "End-to-end logistics coordination including shipping, storage, and delivery",
      features: [
        "Multimodal transportation",
        "Storage solutions",
        "Route optimization",
        "Cargo insurance",
        "Real-time tracking",
      ],
      image: "🚛",
    },
  ];

  const whyChooseUs = [
    {
      icon: Clock,
      title: "24/7 Operations",
      description:
        "Round-the-clock trading and support across global time zones",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Comprehensive risk assessment and mitigation strategies",
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Extensive supplier and buyer network across 50+ countries",
    },
    {
      icon: Award,
      title: "Industry Expertise",
      description: "20+ years of experience in petroleum trading and brokerage",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-overlay" />

        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Comprehensive Petroleum Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 animate-slide-up">
            Expert brokerage and trading services connecting global energy
            markets with precision and reliability
          </p>
          <Button
            variant="hero"
            size="lg"
            className="animate-slide-up"
            onClick={scrollToContact}
          >
            Request Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Our Core Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive petroleum brokerage solutions tailored to meet the
              diverse needs of our global clientele
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-corporate transition-all duration-300 border-border"
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="w-8 h-8 text-gold-foreground" />
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <CheckCircle className="w-4 h-4 text-electric mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Why Choose Our Services
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our comprehensive approach to petroleum brokerage combines
                industry expertise with cutting-edge technology to deliver
                exceptional results for our clients.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-electric rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-electric-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button variant="default" size="lg" onClick={scrollToContact}>
                  Get Started Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="relative">
              <img
                src={supplyChainImage}
                alt="Global Supply Chain Network"
                className="rounded-lg shadow-corporate"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your Petroleum Operations?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Contact our experts today to discuss how our services can streamline
            your petroleum trading and logistics operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" onClick={scrollToContact}>
              <Users className="mr-2 w-5 h-5" />
              Schedule Consultation
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-primary border-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={scrollToContact}
            >
              Request Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
