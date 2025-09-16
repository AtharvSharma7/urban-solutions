import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare,
  Send,
  HelpCircle,
  Users,
  Building
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Emergency Issues",
      description: "For urgent safety concerns",
      contact: "100 / 108",
      subtitle: "24/7 Emergency Services"
    },
    {
      icon: Phone,
      title: "Municipal Issues",
      description: "Non-emergency civic problems",
      contact: "1800-180-0311",
      subtitle: "9 AM - 6 PM, Monday-Saturday"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "General inquiries and support",
      contact: "info@civicreport.gov.in",
      subtitle: "Response within 24 hours"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Municipal Corporation Office",
      contact: "Block A, Civic Centre, Sector 1",
      subtitle: "9 AM - 5 PM, Monday-Saturday"
    }
  ];

  const departments = [
    { name: "Public Works", phone: "+91-11-2345-6001", email: "publicworks@mcd.gov.in" },
    { name: "Waste Management", phone: "+91-11-2345-6002", email: "swm@mcd.gov.in" },
    { name: "Electrical Services", phone: "+91-11-2345-6003", email: "electrical@mcd.gov.in" },
    { name: "Parks & Horticulture", phone: "+91-11-2345-6004", email: "parks@mcd.gov.in" },
    { name: "Water & Sewerage", phone: "+91-11-2345-6005", email: "water@mcd.gov.in" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-success/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch with our team for support, questions, or to learn more about our civic reporting system.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                  <method.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{method.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                <p className="font-bold text-lg text-primary mb-1">{method.contact}</p>
                <p className="text-xs text-muted-foreground">{method.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-6 w-6 text-primary" />
                <span>Send us a Message</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="john.doe@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="What is this regarding?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="support">Technical Support</SelectItem>
                      <SelectItem value="feedback">Feedback/Suggestions</SelectItem>
                      <SelectItem value="report-issue">Help with Report</SelectItem>
                      <SelectItem value="department">Department Specific</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message"
                    placeholder="Please describe your inquiry or concern in detail..."
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Department Contacts & FAQ */}
          <div className="space-y-8">
            {/* Department Contacts */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Building className="h-6 w-6 text-primary" />
                  <span>Department Contacts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departments.map((dept, index) => (
                    <div key={index} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                      <h3 className="font-semibold text-foreground mb-2">{dept.name}</h3>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-sm">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">{dept.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span className="text-muted-foreground">{dept.email}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Office Hours */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-6 w-6 text-primary" />
                  <span>Office Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Monday - Saturday</span>
                    <span className="text-muted-foreground">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday</span>
                    <span className="text-muted-foreground">Closed</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Public Holidays</span>
                    <span className="text-muted-foreground">Closed</span>
                  </div>
                  <div className="border-t border-border pt-3 mt-4">
                    <div className="flex justify-between">
                      <span className="font-medium text-destructive">Emergency Line</span>
                      <span className="text-destructive font-bold">24/7</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Help */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-6 w-6 text-primary" />
                  <span>Quick Help</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Can't find your Report ID?</h4>
                    <p className="text-sm text-muted-foreground">Try searching with the phone number you used when submitting.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Report not showing progress?</h4>
                    <p className="text-sm text-muted-foreground">Some issues take 3-5 business days to be assigned to departments.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Need to add more information?</h4>
                    <p className="text-sm text-muted-foreground">Contact the assigned department directly with your Report ID.</p>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    <Users className="h-4 w-4 mr-2" />
                    View FAQ Page
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Placeholder */}
        <Card className="shadow-lg mt-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-6 w-6 text-primary" />
              <span>Find Us</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-primary/10 to-success/10 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Municipal Corporation Office</h3>
                <p className="text-muted-foreground mb-4">Block A, Civic Centre, Sector 1<br />New Delhi - 110001</p>
                <Button variant="outline">
                  View on Google Maps
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;