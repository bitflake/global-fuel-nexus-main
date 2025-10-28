import { Card, CardContent } from "@/components/ui/card";
import { 
  Trophy, 
  Users, 
  Globe, 
  Clock, 
  Shield, 
  TrendingUp,
  Award,
  CheckCircle
} from "lucide-react";
import businessMeeting from "@/assets/business-professionals-meeting.jpg";
import diverseTeam from "@/assets/diverse-petroleum-team.jpg";
import femaleExpert from "@/assets/female-petroleum-expert.jpg";

const TrustBadges = () => {
  const stats = [
    {
      icon: Trophy,
      number: "20+",
      label: "Years Experience",
      description: "Industry Leadership"
    },
    {
      icon: Users,
      number: "500+",
      label: "Successful Transactions",
      description: "Proven Track Record"
    },
    {
      icon: Globe,
      number: "50+",
      label: "Countries Served",
      description: "Global Network"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Global Support",
      description: "Always Available"
    },
    {
      icon: Shield,
      number: "100%",
      label: "ISO Certified",
      description: "Quality Guaranteed"
    },
    {
      icon: TrendingUp,
      number: "$2.5B+",
      label: "Trading Volume",
      description: "Market Authority"
    }
  ];

  const certifications = [
    {
      icon: Award,
      title: "ISO 9001:2015",
      subtitle: "Quality Management"
    },
    {
      icon: Shield,
      title: "ISO 14001",
      subtitle: "Environmental Management"
    },
    {
      icon: CheckCircle,
      title: "OHSAS 18001",
      subtitle: "Safety Standards"
    },
    {
      icon: Globe,
      title: "API Certified",
      subtitle: "Industry Standards"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            Trusted by <span className="text-gold">Fortune 500</span> Companies Worldwide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our commitment to excellence, safety, and reliability has earned us the trust of 
            leading companies across the petroleum industry.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="text-center group hover:shadow-corporate transition-all duration-300 border-0 bg-card/60 backdrop-blur-sm hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="mx-auto w-14 h-14 bg-gradient-gold rounded-full flex items-center justify-center mb-4 group-hover:shadow-gold-glow transition-all duration-300">
                  <stat.icon className="w-7 h-7 text-gold-foreground" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-semibold text-foreground mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Expert Team Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {/* Team Image */}
          <div className="relative overflow-hidden rounded-2xl">
            <img 
              src={businessMeeting} 
              alt="Professional petroleum industry executives in business meeting"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Expert Leadership Team</h3>
                <p className="text-gray-200">20+ years of combined industry experience</p>
              </div>
            </div>
          </div>
          
          {/* Expert Profile */}
          <div className="flex items-center">
            <div className="flex space-x-6 items-center">
              <div className="relative">
                <img 
                  src={femaleExpert} 
                  alt="Senior petroleum industry expert"
                  className="w-32 h-32 rounded-full object-cover border-4 border-gold"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-gold-foreground" />
                </div>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-primary mb-2">Sarah Martinez</h4>
                <p className="text-lg text-muted-foreground mb-1">Senior Trading Director</p>
                <p className="text-foreground font-medium mb-3">"20+ years in petroleum markets"</p>
                <p className="text-muted-foreground">Leading our team to deliver exceptional results for Fortune 500 clients worldwide.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-gradient-hero rounded-2xl p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Industry Certifications & Compliance
            </h3>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              We maintain the highest industry standards and certifications to ensure quality, 
              safety, and environmental responsibility in all our operations.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="mx-auto w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 border border-white/20 group-hover:bg-white/20 transition-colors">
                  <cert.icon className="w-8 h-8 text-gold" />
                </div>
                <div className="font-bold text-white mb-1">{cert.title}</div>
                <div className="text-sm text-gray-300">{cert.subtitle}</div>
              </div>
            ))}
          </div>

          {/* Additional Trust Elements */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <p className="text-lg font-semibold mb-2">Regulatory Compliance</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300">
                <span>• OFAC Compliance</span>
                <span>• AML/KYC Procedures</span>
                <span>• International Trade Laws</span>
                <span>• Environmental Regulations</span>
                <span>• Safety Standards</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;