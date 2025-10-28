import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Quote, 
  Star, 
  ArrowLeft, 
  ArrowRight,
  Building,
  Users,
  TrendingUp
} from "lucide-react";
import { useState } from "react";

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      content: "Global Petroleum has been our trusted partner for over 5 years. Their expertise in aviation fuel procurement and 24/7 support have been crucial to our operations across 15 international routes.",
      author: "Sarah Chen",
      position: "Chief Procurement Officer",
      company: "SkyWings Airlines", 
      industry: "Aviation",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      deal: "$2.5M Annual Contract"
    },
    {
      content: "The reliability and competitive pricing we get from Global Petroleum for our marine fuel needs is exceptional. Their logistics coordination has streamlined our bunkering operations worldwide.",
      author: "Captain Marcus Rodriguez",
      position: "Fleet Operations Director", 
      company: "Atlantic Shipping Corp",
      industry: "Maritime",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      deal: "$4.2M Marine Fuel Supply"
    },
    {
      content: "Their petrochemical trading expertise helped us secure critical raw materials during market volatility. The quality assurance and documentation process is flawless.",
      author: "Dr. Emma Thompson",
      position: "Supply Chain Manager",
      company: "ChemTech Industries",
      industry: "Petrochemicals", 
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      deal: "$1.8M Chemical Trading"
    },
    {
      content: "Working with Global Petroleum transformed our energy procurement strategy. Their market insights and competitive rates have improved our bottom line significantly.",
      author: "James Patterson",
      position: "Energy Manager",
      company: "Manufacturing Solutions Ltd",
      industry: "Manufacturing",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face", 
      rating: 5,
      deal: "$3.1M Energy Supply"
    }
  ];

  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Satisfied Clients",
      color: "text-electric"
    },
    {
      icon: Building,
      number: "50+",
      label: "Fortune 500 Partners",
      color: "text-gold"
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "Client Retention",
      color: "text-green-600"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            What Our <span className="text-gold">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted by industry leaders worldwide. See how our petroleum brokerage services 
            have transformed their operations and bottom line.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 shadow-corporate bg-card/60 backdrop-blur-sm hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-8">
                <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${stat.color} bg-current/10`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="font-medium text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Testimonial */}
        <div className="max-w-5xl mx-auto">
          <Card className="border-0 shadow-corporate bg-card/80 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Testimonial Content */}
                <div className="p-8 lg:p-12">
                  <div className="mb-6">
                    <Quote className="w-12 h-12 text-gold mb-4" />
                    <p className="text-lg leading-relaxed text-foreground mb-6">
                      "{current.content}"
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-6">
                      {[...Array(current.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4 mb-6">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={current.avatar} alt={current.author} />
                      <AvatarFallback className="bg-gradient-gold text-gold-foreground font-semibold">
                        {current.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground text-lg">{current.author}</div>
                      <div className="text-muted-foreground">{current.position}</div>
                      <div className="font-medium text-primary">{current.company}</div>
                    </div>
                  </div>

                  {/* Deal Info */}
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-electric/10 text-electric border-electric/20">
                      {current.industry}
                    </Badge>
                    <Badge variant="secondary" className="bg-gold/10 text-gold border-gold/20">
                      {current.deal}
                    </Badge>
                  </div>
                </div>

                {/* Navigation & Company Logos */}
                <div className="bg-gradient-hero p-8 lg:p-12 text-white flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-semibold mb-4">Trusted by Industry Leaders</h4>
                    
                    {/* Company Logos Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {['ExxonMobil', 'Shell', 'BP', 'Chevron', 'Total', 'ConocoPhillips'].map((company, index) => (
                        <div key={index} className="h-16 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                          <span className="text-sm font-medium text-center px-2">{company}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={prevTestimonial}
                        className="text-white hover:bg-white/20 border border-white/30"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={nextTestimonial}
                        className="text-white hover:bg-white/20 border border-white/30"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="flex space-x-2">
                      {testimonials.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentTestimonial(index)}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentTestimonial ? 'bg-white' : 'bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;