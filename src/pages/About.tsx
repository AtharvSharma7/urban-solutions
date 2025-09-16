import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  MapPin, 
  Users, 
  Shield, 
  Clock, 
  CheckCircle, 
  Phone,
  Mail,
  Globe,
  Award,
  Heart,
  Target
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Transparency",
      description: "Every report is tracked publicly with real-time updates from submission to resolution."
    },
    {
      icon: Users,
      title: "Community-Driven",
      description: "Empowering citizens to actively participate in improving their neighborhoods."
    },
    {
      icon: Clock,
      title: "Efficient Processing",
      description: "Streamlined workflow ensures issues are addressed quickly and effectively."
    },
    {
      icon: CheckCircle,
      title: "Proven Results",
      description: "95% citizen satisfaction rate with average 3.2-day resolution time."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Municipal Technology Director",
      department: "Information Technology"
    },
    {
      name: "Mike Rodriguez",
      role: "Public Works Supervisor",
      department: "Public Works"
    },
    {
      name: "Lisa Chen",
      role: "Community Engagement Manager", 
      department: "Citizen Services"
    }
  ];

  const stats = [
    { icon: Users, value: "50,000+", label: "Registered Citizens" },
    { icon: CheckCircle, value: "25,000+", label: "Issues Resolved" },
    { icon: Clock, value: "3.2 days", label: "Avg Response Time" },
    { icon: Award, value: "95%", label: "Satisfaction Rate" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-success/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Our <span className="text-primary">Civic System</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Building stronger communities through transparent communication, 
              efficient problem-solving, and citizen empowerment.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe every citizen deserves a voice in shaping their community. Our Civic Issue 
                Reporting & Resolution System bridges the gap between residents and municipal services, 
                creating a transparent, efficient pathway for community improvement.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Target className="h-6 w-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Empower Citizens</h3>
                    <p className="text-muted-foreground">Give every resident the tools to report and track civic issues</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="h-6 w-6 text-success mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Build Trust</h3>
                    <p className="text-muted-foreground">Foster transparency between government and community</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="h-6 w-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground">Ensure Accountability</h3>
                    <p className="text-muted-foreground">Track progress and maintain high service standards</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-success/10 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-background rounded-full mb-3">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Our System?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Designed with both citizens and municipal staff in mind, our platform delivers results
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Dedicated municipal professionals working to serve our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-success/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.department}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  How long does it take to resolve an issue?
                </h3>
                <p className="text-muted-foreground">
                  Resolution times vary by issue type and complexity. Our average resolution time is 3.2 days, 
                  with urgent safety issues prioritized for same-day or next-day response.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Can I report issues anonymously?
                </h3>
                <p className="text-muted-foreground">
                  Yes, you can submit reports without providing personal information. However, providing 
                  contact details helps us follow up if we need clarification or want to notify you of resolution.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  What types of issues can I report?
                </h3>
                <p className="text-muted-foreground">
                  You can report various municipal issues including potholes, broken streetlights, 
                  waste management problems, water/drainage issues, park maintenance, sidewalk problems, 
                  and traffic signal malfunctions.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Is my data secure and private?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we take data privacy seriously. All personal information is encrypted and only 
                  used for issue resolution purposes. Photos and location data are used solely to 
                  identify and address the reported problems.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join our community in making a positive impact. Report an issue today 
            or learn more about how you can get involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-3">
              <Link to="/report">Report an Issue</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-3 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;