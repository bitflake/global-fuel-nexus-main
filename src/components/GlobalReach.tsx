import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Globe, 
  Building, 
  Users, 
  Truck, 
  Ship,
  Plane,
  Factory
} from "lucide-react";

const GlobalReach = () => {
  const regions = [
    {
      name: "North America",
      offices: 3,
      partners: 45,
      countries: 3,
      highlight: "Houston HQ",
      color: "bg-electric",
      position: "top-1/4 left-1/4"
    },
    {
      name: "Europe", 
      offices: 2,
      partners: 38,
      countries: 12,
      highlight: "London Hub",
      color: "bg-gold",
      position: "top-1/3 left-1/2"
    },
    {
      name: "Middle East",
      offices: 4,
      partners: 62,
      countries: 8,
      highlight: "Dubai Center",
      color: "bg-green-600",
      position: "top-2/5 right-1/3"
    },
    {
      name: "Asia Pacific",
      offices: 5,
      partners: 89,
      countries: 15,
      highlight: "Singapore Hub",
      color: "bg-purple-600",
      position: "bottom-1/3 right-1/4"
    },
    {
      name: "Africa",
      offices: 2,
      partners: 24,
      countries: 6,
      highlight: "Lagos Office",
      color: "bg-orange-600",
      position: "bottom-1/4 left-1/2"
    }
  ];

  const capabilities = [
    {
      icon: Factory,
      title: "Refinery Partnerships",
      count: "150+",
      description: "Direct relationships with major refineries worldwide"
    },
    {
      icon: Ship,
      title: "Port Networks",
      count: "200+",
      description: "Strategic port access across all major shipping lanes"
    },
    {
      icon: Plane,
      title: "Aviation Hubs",
      count: "300+",
      description: "Airport fuel supply networks globally"
    },
    {
      icon: Truck,
      title: "Distribution Centers",
      count: "500+",
      description: "Local distribution and storage facilities"
    }
  ];

  const keyMarkets = [
    { country: "USA", flag: "🇺🇸", volume: "25.2M BBL", growth: "+12%" },
    { country: "UAE", flag: "🇦🇪", volume: "18.7M BBL", growth: "+8%" },
    { country: "Singapore", flag: "🇸🇬", volume: "22.1M BBL", growth: "+15%" },
    { country: "UK", flag: "🇬🇧", volume: "14.3M BBL", growth: "+6%" },
    { country: "Netherlands", flag: "🇳🇱", volume: "16.8M BBL", growth: "+9%" },
    { country: "South Korea", flag: "🇰🇷", volume: "12.5M BBL", growth: "+11%" }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            Global <span className="text-gold">Reach</span> & Network
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Strategic presence across 50+ countries with local expertise, regional partnerships, 
            and 24/7 operations ensuring seamless petroleum trading worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* World Map Representation */}
          <Card className="border-0 shadow-corporate bg-card/80 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center">
                <Globe className="w-6 h-6 text-gold mr-2" />
                Regional Operations
              </h3>
              
              {/* Simplified World Map */}
              <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-8 mb-6 h-80 overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-dots"></div>
                
                {regions.map((region, index) => (
                  <div 
                    key={index}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${region.position}`}
                  >
                    <div className="group cursor-pointer">
                      <div className={`w-4 h-4 ${region.color} rounded-full shadow-lg animate-pulse group-hover:scale-150 transition-all duration-300`}></div>
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 min-w-48">
                        <div className="font-semibold text-primary">{region.name}</div>
                        <div className="text-sm text-muted-foreground">{region.highlight}</div>
                        <div className="flex justify-between text-xs mt-1">
                          <span>{region.offices} Offices</span>
                          <span>{region.partners} Partners</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Connection Lines (decorative) */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"></div>
              </div>

              {/* Regional Stats */}
              <div className="space-y-3">
                {regions.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${region.color} rounded-full`}></div>
                      <span className="font-medium">{region.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {region.countries} countries • {region.partners} partners
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Global Capabilities */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center">
              <Building className="w-6 h-6 text-gold mr-2" />
              Infrastructure & Capabilities
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((capability, index) => (
                <Card key={index} className="border-0 shadow-sm bg-card/60 backdrop-blur-sm hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center group-hover:shadow-gold-glow transition-all duration-300">
                        <capability.icon className="w-6 h-6 text-gold-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="text-2xl font-bold text-primary">{capability.count}</div>
                        <div className="font-semibold text-foreground text-sm">{capability.title}</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                      {capability.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Key Markets */}
            <Card className="border-0 shadow-corporate bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-primary mb-4 flex items-center">
                  <MapPin className="w-5 h-5 text-electric mr-2" />
                  Key Trading Markets
                </h4>
                <div className="space-y-3">
                  {keyMarkets.map((market, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded-lg hover:bg-background/80 transition-colors">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{market.flag}</span>
                        <div>
                          <div className="font-medium">{market.country}</div>
                          <div className="text-sm text-muted-foreground">{market.volume} annual</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                        {market.growth}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Global Stats Banner */}
        <Card className="border-0 shadow-corporate bg-gradient-hero text-white">
          <CardContent className="p-12 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-gray-200">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">16</div>
                <div className="text-gray-200">Regional Offices</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">258</div>
                <div className="text-gray-200">Global Partners</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-gray-200">Operations</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default GlobalReach;