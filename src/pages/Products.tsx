import Navigation from "@/components/Navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Download,
  CheckCircle,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import heroImage from "@/assets/oil-tanker-terminal.jpg";
import productsInfographic from "@/assets/petroleum-products-infographic.jpg";
import { scrollToContact } from "@/lib/scrollToContact";

const Products = () => {
  const productCategories = [
    {
      category: "Crude Oil",
      products: [
        {
          name: "Brent Crude",
          specifications: "API: 38°, Sulfur: 0.37%",
          origin: "North Sea",
          availability: "Available",
          price: "Market Price",
          description: "Premium light sweet crude oil benchmark",
        },
        {
          name: "WTI Crude",
          specifications: "API: 39.6°, Sulfur: 0.24%",
          origin: "USA",
          availability: "Available",
          price: "Market Price",
          description: "West Texas Intermediate light crude oil",
        },
        {
          name: "Dubai Crude",
          specifications: "API: 31°, Sulfur: 2.0%",
          origin: "UAE",
          availability: "Available",
          price: "Market Price",
          description: "Medium sour crude oil benchmark for Asia",
        },
      ],
    },
    {
      category: "Refined Products",
      products: [
        {
          name: "Jet A1 Fuel",
          specifications: "ASTM D1655, DEF STAN 91-91",
          origin: "Global Refineries",
          availability: "Available",
          price: "Quote on Request",
          description: "Aviation turbine fuel for commercial aircraft",
        },
        {
          name: "Ultra Low Sulfur Diesel",
          specifications: "EN590, ASTM D975",
          origin: "Global Refineries",
          availability: "Available",
          price: "Market Price",
          description: "High-quality diesel fuel for automotive use",
        },
        {
          name: "Marine Gas Oil",
          specifications: "ISO 8217 DMA/DMZ",
          origin: "Global Refineries",
          availability: "Available",
          price: "Quote on Request",
          description: "Marine fuel for ship engines",
        },
      ],
    },
    {
      category: "Gas Products",
      products: [
        {
          name: "Propane",
          specifications: "HD-5, Commercial Grade",
          origin: "Global Suppliers",
          availability: "Available",
          price: "Market Price",
          description: "Liquefied petroleum gas for various applications",
        },
        {
          name: "Butane",
          specifications: "Commercial Grade",
          origin: "Global Suppliers",
          availability: "Available",
          price: "Market Price",
          description:
            "Liquefied petroleum gas for blending and petrochemicals",
        },
        {
          name: "Natural Gas",
          specifications: "Pipeline Quality",
          origin: "Global Suppliers",
          availability: "Available",
          price: "Market Price",
          description: "Clean burning natural gas for power generation",
        },
      ],
    },
    {
      category: "Petrochemicals",
      products: [
        {
          name: "Polyethylene",
          specifications: "HDPE, LDPE, LLDPE",
          origin: "Global Producers",
          availability: "Available",
          price: "Quote on Request",
          description: "Plastic resins for manufacturing applications",
        },
        {
          name: "Polypropylene",
          specifications: "Homopolymer, Copolymer",
          origin: "Global Producers",
          availability: "Available",
          price: "Quote on Request",
          description: "Versatile thermoplastic for various industries",
        },
        {
          name: "Ethylene Glycol",
          specifications: "MEG, DEG, TEG",
          origin: "Global Producers",
          availability: "Available",
          price: "Market Price",
          description: "Chemical intermediate for polyester production",
        },
      ],
    },
  ];

  const certifications = [
    "ISO 9001:2015 Quality Management",
    "ISO 14001:2015 Environmental Management",
    "OHSAS 18001 Occupational Health & Safety",
    "API Q1 Petroleum Industry Quality",
    "ISCC Sustainability Certification",
  ];

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Available":
        return "bg-green-500";
      case "Limited":
        return "bg-yellow-500";
      case "Out of Stock":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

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
            Premium Petroleum Products
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 animate-slide-up">
            Comprehensive portfolio of crude oil, refined products, and
            petrochemicals from trusted global sources
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="animate-slide-up">
              Download Catalog
              <Download className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white hover:bg-white hover:text-primary animate-slide-up"
              onClick={scrollToContact}
            >
              Request Quote
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Comprehensive Product Range
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our extensive product portfolio spans the entire petroleum value
                chain, from crude oil sourcing to specialized petrochemical
                derivatives. We maintain strategic relationships with leading
                refineries and producers worldwide.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Quality Assured</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Global Sourcing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Competitive Pricing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Reliable Supply</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={productsInfographic}
                alt="Petroleum Products Breakdown"
                className="rounded-lg shadow-corporate"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Product Categories
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Browse our comprehensive selection of petroleum products with
              detailed specifications and real-time availability
            </p>
          </div>

          <div className="space-y-12">
            {productCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-background rounded-lg p-6 shadow-corporate"
              >
                <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2 text-primary" />
                  {category.category}
                </h3>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.products.map((product, productIndex) => (
                    <Card
                      key={productIndex}
                      className="hover:shadow-lg transition-all duration-300 border-border"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <CardTitle className="text-lg text-foreground">
                            {product.name}
                          </CardTitle>
                          <Badge
                            variant="secondary"
                            className={`${getAvailabilityColor(
                              product.availability
                            )} text-white`}
                          >
                            {product.availability}
                          </Badge>
                        </div>
                        <CardDescription className="text-muted-foreground">
                          {product.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-sm">
                          <strong className="text-foreground">
                            Specifications:
                          </strong>
                          <p className="text-muted-foreground">
                            {product.specifications}
                          </p>
                        </div>
                        <div className="text-sm">
                          <strong className="text-foreground">Origin:</strong>
                          <p className="text-muted-foreground">
                            {product.origin}
                          </p>
                        </div>
                        <div className="text-sm">
                          <strong className="text-foreground">Price:</strong>
                          <p className="text-muted-foreground">
                            {product.price}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={scrollToContact}
                        >
                          Get Quote
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Certifications */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Quality Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our commitment to quality is backed by internationally recognized
              certifications and standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center border-border">
                <CardContent className="pt-6">
                  <AlertCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                  <p className="font-medium text-foreground">{cert}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Our team of experts can help you find the right petroleum products
            for your specific requirements. Contact us for personalized
            recommendations and competitive pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Speak with Expert
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-primary border-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Download Specifications
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
