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
  Fuel,
  Plane,
  Ship,
  Flame,
  Factory,
  Beaker,
  CheckCircle,
  ArrowRight,
  FileText,
  Award,
} from "lucide-react";
import { useState } from "react";
import { scrollToContact } from "@/lib/scrollToContact";

const ProductPortfolio = () => {
  const [activeCategory, setActiveCategory] = useState("crude");

  const productCategories = [
    { id: "crude", label: "Crude Oil", icon: Fuel },
    { id: "aviation", label: "Aviation Fuels", icon: Plane },
    { id: "marine", label: "Marine Fuels", icon: Ship },
    { id: "gas", label: "LPG & Gas", icon: Flame },
    { id: "petrochemicals", label: "Petrochemicals", icon: Factory },
    { id: "specialty", label: "Specialty Products", icon: Beaker },
  ];

  const products = {
    crude: [
      {
        name: "WTI Crude Oil",
        grade: "Light Sweet Crude",
        api: "39.6° API",
        sulfur: "< 0.24%",
        origin: "USA",
        specifications: ["ASTM D4057", "IP 051", "ASTM D4177"],
        availability: "Available",
        minOrder: "25,000 BBL",
        delivery: "Pipeline, Tanker",
      },
      {
        name: "Brent Crude Oil",
        grade: "Light Sweet Crude",
        api: "38.3° API",
        sulfur: "< 0.37%",
        origin: "North Sea",
        specifications: ["BS 2000", "IP 365", "ASTM D4294"],
        availability: "Available",
        minOrder: "50,000 BBL",
        delivery: "Tanker, Pipeline",
      },
    ],
    aviation: [
      {
        name: "Jet A-1 Fuel",
        grade: "Kerosene Type",
        flashPoint: "> 38°C",
        freezePoint: "< -47°C",
        origin: "Global",
        specifications: ["ASTM D1655", "DEF STAN 91-91", "AFQRJOS"],
        availability: "Available",
        minOrder: "1,000 MT",
        delivery: "Airport Delivery",
      },
      {
        name: "Jet A Fuel",
        grade: "Kerosene Type",
        flashPoint: "> 38°C",
        freezePoint: "< -40°C",
        origin: "USA",
        specifications: ["ASTM D1655", "AFQRJOS"],
        availability: "Available",
        minOrder: "500 MT",
        delivery: "Airport Delivery",
      },
    ],
    marine: [
      {
        name: "Marine Gas Oil",
        grade: "DMA Grade",
        sulfur: "< 0.10%",
        viscosity: "< 6.0 cSt",
        origin: "Global",
        specifications: ["ISO 8217", "EN 590"],
        availability: "Available",
        minOrder: "500 MT",
        delivery: "Bunkering",
      },
      {
        name: "Heavy Fuel Oil",
        grade: "RMG 380",
        sulfur: "< 0.50%",
        viscosity: "< 380 cSt",
        origin: "Singapore",
        specifications: ["ISO 8217", "MARPOL"],
        availability: "Available",
        minOrder: "1,000 MT",
        delivery: "Ship-to-Ship",
      },
    ],
    gas: [
      {
        name: "Liquefied Petroleum Gas",
        grade: "Commercial Propane",
        purity: "> 95%",
        moisture: "< 50 ppm",
        origin: "Middle East",
        specifications: ["ASTM D1835", "EN 589"],
        availability: "Available",
        minOrder: "2,000 MT",
        delivery: "LPG Carrier",
      },
      {
        name: "Natural Gas",
        grade: "Pipeline Quality",
        heating: "1,000 BTU/scf",
        methane: "> 85%",
        origin: "USA",
        specifications: ["ASTM D3588", "GPA 2145"],
        availability: "Available",
        minOrder: "10 MMCF",
        delivery: "Pipeline",
      },
    ],
    petrochemicals: [
      {
        name: "Naphtha",
        grade: "Full Range",
        octane: "65 RON",
        benzene: "< 1.0%",
        origin: "Asia",
        specifications: ["ASTM D86", "ASTM D5769"],
        availability: "Available",
        minOrder: "5,000 MT",
        delivery: "Tanker",
      },
      {
        name: "Ethylene",
        grade: "Polymer Grade",
        purity: "> 99.9%",
        acetylene: "< 5 ppm",
        origin: "Global",
        specifications: ["ASTM D2505", "ISO 8028"],
        availability: "Limited",
        minOrder: "1,000 MT",
        delivery: "Specialized Tanker",
      },
    ],
    specialty: [
      {
        name: "Aviation Turbine Fuel",
        grade: "JP-8 Military",
        flashPoint: "> 38°C",
        lubricity: "Enhanced",
        origin: "USA",
        specifications: ["ASTM D1655", "DEF STAN 91-87"],
        availability: "Limited",
        minOrder: "100 MT",
        delivery: "Secure Transport",
      },
      {
        name: "Racing Fuel",
        grade: "High Octane",
        octane: "110+ RON",
        oxygenates: "MTBE Free",
        origin: "Europe",
        specifications: ["FIA Standards", "Custom Blend"],
        availability: "Available",
        minOrder: "50 MT",
        delivery: "Specialized",
      },
    ],
  };

  const currentProducts =
    products[activeCategory as keyof typeof products] || [];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            Premium Product <span className="text-gold">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive range of petroleum products with certified quality,
            competitive pricing, and reliable supply chains across global
            markets.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {productCategories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "hero" : "outline_gold"}
              onClick={() => setActiveCategory(category.id)}
              className="group"
            >
              <category.icon className="w-4 h-4 mr-2" />
              {category.label}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {currentProducts.map((product, index) => (
            <Card
              key={index}
              className="group hover:shadow-corporate transition-all duration-300 border-0 shadow-sm bg-card/80 backdrop-blur-sm hover:-translate-y-2"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle className="text-xl text-primary group-hover:text-primary-light transition-colors">
                    {product.name}
                  </CardTitle>
                  <Badge
                    variant={
                      product.availability === "Available"
                        ? "default"
                        : "secondary"
                    }
                    className={
                      product.availability === "Available"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : ""
                    }
                  >
                    {product.availability}
                  </Badge>
                </div>
                <CardDescription className="text-base">
                  {product.grade} • Origin: {product.origin}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Specifications Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Grade</div>
                    <div className="font-medium">{product.grade}</div>
                  </div>

                  {product.api && (
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">
                        API Gravity
                      </div>
                      <div className="font-medium">{product.api}</div>
                    </div>
                  )}

                  {product.sulfur && (
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">
                        Sulfur Content
                      </div>
                      <div className="font-medium">{product.sulfur}</div>
                    </div>
                  )}

                  {product.flashPoint && (
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">
                        Flash Point
                      </div>
                      <div className="font-medium">{product.flashPoint}</div>
                    </div>
                  )}

                  {product.octane && (
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">
                        Octane Rating
                      </div>
                      <div className="font-medium">{product.octane}</div>
                    </div>
                  )}

                  {product.purity && (
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">
                        Purity
                      </div>
                      <div className="font-medium">{product.purity}</div>
                    </div>
                  )}
                </div>

                {/* Specifications Standards */}
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground mb-2">
                    Quality Standards
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.specifications.map((spec, specIndex) => (
                      <Badge
                        key={specIndex}
                        variant="outline"
                        className="text-xs"
                      >
                        <Award className="w-3 h-3 mr-1" />
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Delivery Info */}
                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-secondary/20 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Min. Order
                    </div>
                    <div className="font-medium">{product.minOrder}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Delivery
                    </div>
                    <div className="font-medium">{product.delivery}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Button
                    variant="hero"
                    size="sm"
                    className="flex-1 group"
                    onClick={scrollToContact}
                  >
                    Request Quote
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline_gold" size="sm" className="group">
                    <FileText className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quality Assurance Banner */}
        <Card className="border-0 shadow-corporate bg-gradient-hero text-white">
          <CardContent className="p-12 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Quality Guaranteed • Globally Certified
              </h3>
              <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
                All products undergo rigorous quality testing and come with
                comprehensive documentation. Our ISO-certified processes ensure
                consistent quality and regulatory compliance worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="xl" className="group">
                  Download Product Catalog
                  <FileText className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                </Button>
                <Button
                  variant="outline_gold"
                  size="xl"
                  onClick={scrollToContact}
                >
                  Contact Product Specialist
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ProductPortfolio;
