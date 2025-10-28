import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Globe2,
  Fuel,
  Plane,
  Ship,
  Flame,
  ArrowRight,
} from "lucide-react";
import analystImage from "@/assets/market-analyst-trading.jpg";

const MarketInsights = () => {
  const marketData = [
    {
      product: "Crude Oil (WTI)",
      price: "$72.45",
      change: "+1.23",
      percentage: "+1.7%",
      trend: "up",
      icon: Fuel,
    },
    {
      product: "Jet Fuel A1",
      price: "$85.20",
      change: "-0.45",
      percentage: "-0.5%",
      trend: "down",
      icon: Plane,
    },
    {
      product: "Marine Gas Oil",
      price: "$78.90",
      change: "+2.15",
      percentage: "+2.8%",
      trend: "up",
      icon: Ship,
    },
    {
      product: "Natural Gas",
      price: "$3.42",
      change: "+0.08",
      percentage: "+2.4%",
      trend: "up",
      icon: Flame,
    },
  ];

  const newsItems = [
    {
      title: "Global Oil Demand Reaches New Heights",
      time: "2 hours ago",
      category: "Market Analysis",
    },
    {
      title: "New Refinery Operations Begin in Middle East",
      time: "4 hours ago",
      category: "Industry News",
    },
    {
      title: "Aviation Fuel Prices Show Stability",
      time: "6 hours ago",
      category: "Aviation Sector",
    },
    {
      title: "Marine Fuel Regulations Update",
      time: "1 day ago",
      category: "Compliance",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            Live Market <span className="text-gold">Insights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay ahead with real-time petroleum market data, price movements,
            and industry analysis from our expert trading team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Prices */}
          <div className="lg:col-span-2">
            <Card className="mb-8 border-0 shadow-corporate bg-card/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <BarChart3 className="w-6 h-6 text-gold" />
                  <span>Live Market Prices</span>
                  <Badge variant="secondary" className="ml-auto animate-pulse">
                    Live
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {marketData.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 bg-background/50 rounded-lg border border-border/50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center">
                            <item.icon className="w-5 h-5 text-gold-foreground" />
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">
                              {item.product}
                            </div>
                            <div className="text-2xl font-bold text-primary">
                              {item.price}
                            </div>
                          </div>
                        </div>
                        <div
                          className={`text-right ${
                            item.trend === "up"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          <div className="flex items-center space-x-1">
                            {item.trend === "up" ? (
                              <TrendingUp className="w-4 h-4" />
                            ) : (
                              <TrendingDown className="w-4 h-4" />
                            )}
                            <span className="font-semibold">{item.change}</span>
                          </div>
                          <div className="text-sm">{item.percentage}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Market Analysis with Expert */}
            <Card className="border-0 shadow-corporate bg-card/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Globe2 className="w-6 h-6 text-electric" />
                  <span>Market Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Expert Analyst Section */}
                <div className="flex items-center space-x-4 mb-6 p-4 bg-background/50 rounded-lg">
                  <img
                    src={analystImage}
                    alt="Professional petroleum market analyst"
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <div className="font-semibold text-foreground">
                      Michael Chen
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Senior Market Analyst
                    </div>
                    <Badge variant="secondary" className="text-xs mt-1">
                      Live Analysis
                    </Badge>
                  </div>
                </div>

                <div className="bg-gradient-hero rounded-lg p-6 text-white">
                  <h4 className="text-lg font-semibold mb-3">
                    Today's Market Summary
                  </h4>
                  <p className="text-gray-200 mb-4 leading-relaxed">
                    Global petroleum markets are showing strong momentum with
                    increased demand from Asia-Pacific regions. Crude oil prices
                    have stabilized above $70/barrel, while refined products
                    maintain healthy margins. Aviation sector recovery continues
                    to drive jet fuel demand.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-white/20 text-white border-white/30"
                    >
                      Bullish Trend
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-white/20 text-white border-white/30"
                    >
                      High Demand
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-white/20 text-white border-white/30"
                    >
                      Stable Supply
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Industry News */}
          <div>
            <Card className="border-0 shadow-corporate bg-card/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-primary">Industry News</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {newsItems.map((news, index) => (
                    <div
                      key={index}
                      className="pb-4 border-b border-border/50 last:border-0 last:pb-0"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <h5 className="font-semibold text-foreground text-sm leading-tight mb-1">
                            {news.title}
                          </h5>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <span>{news.time}</span>
                            <span>•</span>
                            <Badge variant="outline" className="text-xs py-0">
                              {news.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline_gold" className="w-full mt-6 group">
                  View All News
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            {/* Price Alerts */}
            {/* <Card className="mt-6 border-0 shadow-corporate bg-card/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-primary">Price Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Get instant notifications when prices hit your target levels.
                </p>
                <Button variant="hero" className="w-full">
                  Set Up Alerts
                </Button>
              </CardContent>
            </Card> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketInsights;
