import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  MessageSquare,
  Send
} from "lucide-react";
import supportRepresentative from "@/assets/customer-support-representative.jpg";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
            Get in Touch with Our Experts
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to start trading? Our experienced team is standing by 24/7 to assist 
            with your petroleum trading needs and provide personalized solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Support Representative */}
            <Card className="bg-gradient-gold p-6 text-gold-foreground">
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src={supportRepresentative} 
                  alt="Customer support representative providing 24/7 assistance"
                  className="w-16 h-16 rounded-full object-cover border-2 border-gold-foreground"
                />
                <div>
                  <div className="font-semibold text-lg">Emma Rodriguez</div>
                  <div className="text-sm opacity-90">Customer Success Manager</div>
                  <div className="text-sm opacity-75">Available 24/7 for support</div>
                </div>
              </div>
              <p className="text-sm opacity-90 leading-relaxed">
                "Our dedicated support team is here to assist you with all your petroleum trading needs. 
                Contact us anytime - we're always ready to help!"
              </p>
            </Card>
            
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {/* Emergency Hotline */}
                <Card className="border-l-4 border-l-electric bg-card/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-electric rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-electric-foreground" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">24/7 Emergency Hotline</div>
                        <div className="text-lg font-bold text-electric">+1 (555) 123-FUEL</div>
                        <div className="text-sm text-muted-foreground">Immediate assistance available</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Main Office */}
                <Card className="bg-card/60 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-gold-foreground" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-2">Global Headquarters</div>
                        <div className="text-muted-foreground">
                          1250 Energy Plaza<br />
                          Houston, TX 77002<br />
                          United States
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Business Hours */}
                <Card className="bg-card/60 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-2">Business Hours</div>
                        <div className="text-muted-foreground space-y-1">
                          <div>Trading Desk: 24/7</div>
                          <div>Office: Mon-Fri, 8:00 AM - 6:00 PM CST</div>
                          <div>Emergency Support: Always Available</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Email Contacts */}
                <Card className="bg-card/60 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6 text-gold-foreground" />
                      </div>
                      <div className="space-y-2">
                        <div className="font-semibold text-foreground">Email Contacts</div>
                        <div className="space-y-1 text-sm">
                          <div><span className="font-medium">Trading:</span> <span className="text-electric">trading@globalpetroleum.com</span></div>
                          <div><span className="font-medium">Support:</span> <span className="text-electric">support@globalpetroleum.com</span></div>
                          <div><span className="font-medium">Compliance:</span> <span className="text-electric">compliance@globalpetroleum.com</span></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card/80 backdrop-blur-sm shadow-corporate">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center space-x-2">
                <MessageSquare className="w-6 h-6 text-gold" />
                <span>Request a Quote</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name *
                    </label>
                    <Input placeholder="John" className="bg-background/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name *
                    </label>
                    <Input placeholder="Doe" className="bg-background/50" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company *
                  </label>
                  <Input placeholder="Your Company Name" className="bg-background/50" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <Input type="email" placeholder="john@company.com" className="bg-background/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone
                    </label>
                    <Input placeholder="+1 (555) 123-4567" className="bg-background/50" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Product Interest
                  </label>
                  <select className="w-full px-3 py-2 border border-input rounded-md bg-background/50 text-foreground">
                    <option>Select Product Type</option>
                    <option>Crude Oil</option>
                    <option>Aviation Fuel (Jet A1)</option>
                    <option>Marine Fuel (EN590, D2, D6)</option>
                    <option>LPG & Natural Gas</option>
                    <option>Petrochemicals</option>
                    <option>Logistics Services</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea 
                    placeholder="Please provide details about your requirements, quantities, delivery location, and timeline..."
                    className="bg-background/50 min-h-[120px]"
                  />
                </div>
                
                <Button variant="hero" size="lg" className="w-full group">
                  <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Inquiry
                </Button>
                
                <p className="text-sm text-muted-foreground text-center">
                  * Required fields. We'll respond within 2 hours during business hours.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;