import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, MapPin, Upload, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ReportIssue = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reportId] = useState("RPT-" + Math.random().toString(36).substr(2, 9).toUpperCase());
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "Report Submitted Successfully!",
      description: `Your report ID is ${reportId}. You can track its progress.`,
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success/5 via-background to-primary/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-12 pb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-6">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Report Submitted!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for helping improve our community. Your report has been successfully submitted.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <Label className="text-sm font-medium">Your Report ID</Label>
              <div className="text-xl font-bold text-primary mt-1">{reportId}</div>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Save this ID to track your report status. You'll also receive updates if you provided contact information.
            </p>
            <div className="space-y-3">
              <Button asChild className="w-full">
                <a href="/track">Track This Report</a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href="/report">Submit Another Report</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-success/5 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Report a Civic Issue
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Help us improve your community by reporting issues like potholes, broken streetlights, 
            waste management problems, and more.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-6 w-6 text-primary" />
              <span>Issue Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Photo Upload */}
              <div className="space-y-2">
                <Label htmlFor="photo">Photo of the Issue *</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">Click to upload a photo or drag and drop</p>
                  <Button type="button" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose File
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supported formats: JPG, PNG, HEIC (Max 10MB)
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address/Location *</Label>
                  <Input 
                    id="address" 
                    placeholder="Enter street address or landmark" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Auto-detect Location</Label>
                  <Button type="button" variant="outline" className="w-full">
                    <MapPin className="h-4 w-4 mr-2" />
                    Use My Current Location
                  </Button>
                </div>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Issue Category *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select issue category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pothole">🛣️ Pothole/Road Damage</SelectItem>
                    <SelectItem value="streetlight">💡 Streetlight Issue</SelectItem>
                    <SelectItem value="garbage">🗑️ Garbage/Waste Management</SelectItem>
                    <SelectItem value="water">💧 Water/Drainage Issue</SelectItem>
                    <SelectItem value="park">🌳 Parks & Recreation</SelectItem>
                    <SelectItem value="sidewalk">🚶 Sidewalk/Walkway</SelectItem>
                    <SelectItem value="traffic">🚦 Traffic Signal/Sign</SelectItem>
                    <SelectItem value="other">📝 Other Municipal Issue</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea 
                  id="description"
                  placeholder="Please describe the issue in detail. Include when you first noticed it and any safety concerns."
                  className="min-h-[100px]"
                  required
                />
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Contact Information (Optional)</h3>
                <p className="text-sm text-muted-foreground">
                  Providing contact information helps us update you on the progress and ask for clarification if needed.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                  </div>
                </div>
              </div>

              {/* Priority */}
              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="How urgent is this issue?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Low - Cosmetic/Non-urgent</SelectItem>
                    <SelectItem value="medium">🟡 Medium - Needs attention</SelectItem>
                    <SelectItem value="high">🟠 High - Safety concern</SelectItem>
                    <SelectItem value="urgent">🔴 Urgent - Immediate danger</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submit */}
              <div className="pt-6">
                <Button type="submit" size="lg" className="w-full">
                  Submit Report
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-4">
                  By submitting this report, you agree to our terms of service and privacy policy.
                  For emergencies, please call 911 immediately.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportIssue;