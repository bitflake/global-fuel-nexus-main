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
  Users,
  Globe,
  Award,
  Target,
  Eye,
  Heart,
  Handshake,
  Calendar,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import heroImage from "@/assets/corporate-headquarters.jpg";
import meetingImage from "@/assets/corporate-meeting.jpg";

const About = () => {
  const stats = [
    { number: "20+", label: "Years Experience", icon: Calendar },
    { number: "500+", label: "Successful Transactions", icon: Handshake },
    { number: "50+", label: "Countries Served", icon: Globe },
    { number: "24/7", label: "Global Support", icon: Users },
  ];

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description:
        "We strive for excellence in every transaction, maintaining the highest standards of quality and professionalism in our services.",
    },
    {
      icon: Handshake,
      title: "Integrity",
      description:
        "Trust and transparency form the foundation of our business relationships. We conduct all operations with honesty and ethical practices.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Our extensive network spans across continents, enabling us to connect buyers and sellers in markets worldwide.",
    },
    {
      icon: Heart,
      title: "Customer Focus",
      description:
        "Our clients' success is our priority. We tailor our services to meet specific needs and exceed expectations.",
    },
  ];

  const leadership = [
    {
      name: "Michael Rodriguez",
      position: "Chief Executive Officer",
      experience: "25+ years in petroleum trading",
      description:
        "Veteran energy trader with extensive experience in global commodity markets and strategic business development.",
    },
    {
      name: "Sarah Chen",
      position: "Chief Operating Officer",
      experience: "20+ years in operations management",
      description:
        "Operations expert specializing in supply chain optimization and international logistics coordination.",
    },
    {
      name: "David Thompson",
      position: "Head of Trading",
      experience: "18+ years in energy markets",
      description:
        "Senior trader with deep expertise in petroleum derivatives and risk management strategies.",
    },
  ];

  const milestones = [
    {
      year: "2004",
      title: "Company Founded",
      description:
        "Established as a regional petroleum broker focusing on North American markets",
    },
    {
      year: "2008",
      title: "International Expansion",
      description: "Extended operations to European and Middle Eastern markets",
    },
    {
      year: "2012",
      title: "ISO Certification",
      description:
        "Achieved ISO 9001 and ISO 14001 certifications for quality and environmental management",
    },
    {
      year: "2016",
      title: "Digital Transformation",
      description:
        "Launched proprietary trading platform and digital client portal",
    },
    {
      year: "2020",
      title: "Global Presence",
      description:
        "Established offices in 5 continents with 24/7 trading capabilities",
    },
    {
      year: "2024",
      title: "Sustainable Future",
      description:
        "Expanded into renewable energy trading and carbon credit markets",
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
            About Gidor Royale
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 animate-slide-up">
            Connecting global energy markets with trust, expertise, and
            innovation for over two decades
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Leading the Future of Energy Trading
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Gidor Royale has been at the forefront of energy trading for
                over 20 years, facilitating billions of dollars in petroleum
                transactions across six continents. We combine deep industry
                expertise with cutting-edge technology to deliver exceptional
                results for our clients.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our commitment to excellence, integrity, and innovation has
                established us as a trusted partner for major oil companies,
                airlines, shipping firms, and industrial manufacturers
                worldwide.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-gold-foreground" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">
                        {stat.number}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src={meetingImage}
                alt="Corporate Meeting"
                className="rounded-lg shadow-corporate"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="border-border">
              <CardHeader>
                <Target className="w-12 h-12 text-primary mb-4" />
                <CardTitle className="text-2xl text-foreground">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To be the world's most trusted petroleum brokerage, connecting
                  global energy markets through expert facilitation, innovative
                  solutions, and unwavering commitment to our clients' success
                  while promoting sustainable energy practices.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <Eye className="w-12 h-12 text-electric mb-4" />
                <CardTitle className="text-2xl text-foreground">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To shape the future of energy trading by bridging traditional
                  petroleum markets with emerging sustainable energy solutions,
                  creating value for all stakeholders while contributing to a
                  more sustainable energy ecosystem.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The principles that guide our operations and define our commitment
              to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 border-border"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-electric rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-electric-foreground" />
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Meet the experienced professionals who guide our strategic
              direction and drive operational excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="text-center border-border">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-gold-foreground" />
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {leader.name}
                  </CardTitle>
                  <CardDescription className="text-primary font-medium">
                    {leader.position}
                  </CardDescription>
                  <p className="text-sm text-muted-foreground">
                    {leader.experience}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {leader.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Two decades of growth, innovation, and success in global petroleum
              trading
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-border"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`w-full max-w-md ${
                      index % 2 === 0 ? "pr-8" : "pl-8"
                    }`}
                  >
                    <Card className="border-border">
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-gold-foreground">
                              {milestone.year}
                            </span>
                          </div>
                          <CardTitle className="text-lg text-foreground">
                            {milestone.title}
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Global Offices
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our worldwide presence ensures local expertise with global reach
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardHeader>
                <MapPin className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-foreground">
                  North America HQ
                </CardTitle>
                <CardDescription>Houston, Texas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">+1 (713) 555-0123</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">americas@gidorroyal.com</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <MapPin className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-foreground">Europe Office</CardTitle>
                <CardDescription>London, United Kingdom</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">+44 20 7555 0123</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">europe@gidorroyal.com</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <MapPin className="w-8 h-8 text-primary mb-2" />
                <CardTitle className="text-foreground">Asia Pacific</CardTitle>
                <CardDescription>Singapore</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">+65 6555 0123</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">apac@gidorroyal.com</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join hundreds of satisfied clients who trust us with their petroleum
            trading needs. Let's discuss how we can help optimize your energy
            operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Schedule Meeting
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-primary border-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Learn More
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
