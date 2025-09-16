import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Camera, MapPin, Search, CheckCircle, Phone, Users, Clock, Shield } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: Camera,
      title: "Snap",
      description: "Upload photo of the problem"
    },
    {
      icon: MapPin,
      title: "Pin",
      description: "Location auto-detection on map"
    },
    {
      icon: Search,
      title: "Track",
      description: "Follow the status until resolution"
    },
    {
      icon: CheckCircle,
      title: "Trust",
      description: "Transparency & accountability"
    }
  ];

  const stats = [
    { icon: Users, value: "10,000+", label: "Issues Reported" },
    { icon: CheckCircle, value: "8,500+", label: "Issues Resolved" },
    { icon: Clock, value: "3.2 days", label: "Avg Resolution Time" },
    { icon: Shield, value: "95%", label: "Citizen Satisfaction" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-success/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Report Civic Issues.
              <span className="text-primary"> Track.</span>
              <span className="text-success"> Get Resolved.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Help improve your community by reporting issues like potholes, broken streetlights, 
              and waste management problems. Track progress and see real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-3">
                <Link to="/report">Report an Issue</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3">
                <Link to="/track">Track My Report</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent, and effective civic engagement in four easy steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Making a Real Impact
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how our community is working together to create positive change
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-success" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                About Our System
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our Civic Issue Reporting System bridges the gap between citizens and municipal services. 
                We believe in transparent governance and community-driven solutions.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-success mt-0.5" />
                  <span className="text-muted-foreground">Real-time issue tracking and updates</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-success mt-0.5" />
                  <span className="text-muted-foreground">Direct communication with municipal departments</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-success mt-0.5" />
                  <span className="text-muted-foreground">Photo documentation and location mapping</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-success mt-0.5" />
                  <span className="text-muted-foreground">Anonymous reporting options available</span>
                </li>
              </ul>
              <Button asChild className="mt-6">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-success/10 rounded-lg p-8">
              <div className="text-center">
                <Phone className="h-16 w-16 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-foreground mb-4">Need Immediate Help?</h3>
                <p className="text-muted-foreground mb-6">
                  For emergencies, please call your local emergency services. 
                  For non-emergency municipal issues, dial 311.
                </p>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-destructive">911 - Emergencies</div>
                  <div className="text-xl font-semibold text-primary">311 - Municipal Issues</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of citizens who are already helping to improve our community. 
            Your report can make a real impact.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-3">
            <Link to="/report">Get Started Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;