import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Calendar, User, CheckCircle, Clock, AlertCircle, PlayCircle } from "lucide-react";

const TrackReport = () => {
  const [reportId, setReportId] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Mock report data
  const mockReport = {
    id: "RPT-ABC123XYZ",
    category: "Pothole/Road Damage",
    description: "Large pothole on Main Street causing traffic hazard",
    location: "123 Main Street, Downtown",
    dateSubmitted: "2024-01-15",
    priority: "High",
    status: "assigned",
    assignedDepartment: "Public Works Department",
    estimatedCompletion: "2024-01-22",
    updates: [
      {
        date: "2024-01-15",
        status: "submitted",
        message: "Report received and logged into system",
        author: "System"
      },
      {
        date: "2024-01-16",
        status: "under_review",
        message: "Report reviewed by municipal staff. Issue verified through street inspection.",
        author: "Sarah Johnson, Municipal Inspector"
      },
      {
        date: "2024-01-17",
        status: "assigned",
        message: "Assigned to Public Works Department. Scheduled for repair within 5 business days.",
        author: "Mike Rodriguez, Department Supervisor"
      }
    ]
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted": return "bg-blue-100 text-blue-800";
      case "under_review": return "bg-yellow-100 text-yellow-800";
      case "assigned": return "bg-orange-100 text-orange-800";
      case "in_progress": return "bg-purple-100 text-purple-800";
      case "resolved": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "submitted": return <PlayCircle className="h-4 w-4" />;
      case "under_review": return <Search className="h-4 w-4" />;
      case "assigned": return <User className="h-4 w-4" />;
      case "in_progress": return <Clock className="h-4 w-4" />;
      case "resolved": return <CheckCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const formatStatus = (status: string) => {
    return status.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-success/5 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Track Your Report
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enter your report ID or phone number to check the status and progress of your civic issue report.
          </p>
        </div>

        {/* Search Form */}
        <Card className="shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-6 w-6 text-primary" />
              <span>Find Your Report</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reportId">Report ID or Phone Number</Label>
                <Input 
                  id="reportId"
                  value={reportId}
                  onChange={(e) => setReportId(e.target.value)}
                  placeholder="Enter RPT-XXXXXXXXX or phone number used when reporting"
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                <Search className="h-4 w-4 mr-2" />
                Track Report
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        {showResults && (
          <div className="space-y-6">
            {/* Report Overview */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Report Details</span>
                  <Badge className={getStatusColor(mockReport.status)}>
                    {getStatusIcon(mockReport.status)}
                    <span className="ml-1">{formatStatus(mockReport.status)}</span>
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Report ID</Label>
                    <p className="font-mono text-lg">{mockReport.id}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Category</Label>
                    <p className="text-lg">{mockReport.category}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Priority</Label>
                    <Badge variant="outline" className="text-orange-600 border-orange-200">
                      {mockReport.priority}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Date Submitted</Label>
                    <p className="text-lg">{mockReport.dateSubmitted}</p>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                  <p className="text-lg">{mockReport.description}</p>
                </div>
                
                <div className="flex items-start space-x-2">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                    <p className="text-lg">{mockReport.location}</p>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="h-5 w-5 text-primary" />
                    <Label className="font-medium">Assigned Department</Label>
                  </div>
                  <p className="text-lg">{mockReport.assignedDepartment}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Estimated completion: {mockReport.estimatedCompletion}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Status Timeline */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-6 w-6 text-primary" />
                  <span>Progress Timeline</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockReport.updates.map((update, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(update.status)}`}>
                        {getStatusIcon(update.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {formatStatus(update.status)}
                          </Badge>
                          <span className="text-sm text-muted-foreground flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {update.date}
                          </span>
                        </div>
                        <p className="text-foreground">{update.message}</p>
                        <p className="text-sm text-muted-foreground mt-1">— {update.author}</p>
                      </div>
                    </div>
                  ))}
                  
                  {/* Future steps */}
                  <div className="flex items-start space-x-4 opacity-50">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-dashed border-muted-foreground flex items-center justify-center">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge variant="outline" className="text-xs opacity-50">
                          In Progress
                        </Badge>
                        <span className="text-sm text-muted-foreground">Pending</span>
                      </div>
                      <p className="text-muted-foreground">Work in progress - crews will begin repair</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 opacity-50">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-dashed border-muted-foreground flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge variant="outline" className="text-xs opacity-50">
                          Resolved
                        </Badge>
                        <span className="text-sm text-muted-foreground">Pending</span>
                      </div>
                      <p className="text-muted-foreground">Issue resolved and verified complete</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Need to update your report?</h3>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button variant="outline">Add Additional Information</Button>
                    <Button variant="outline">Upload More Photos</Button>
                    <Button variant="outline">Contact Department</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Help Section */}
        <Card className="shadow-lg mt-8">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-4">Don't have your Report ID?</h3>
              <p className="text-muted-foreground mb-4">
                If you can't find your report ID, try searching with the phone number you used when submitting the report.
                You can also contact our support team for assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="outline">Contact Support</Button>
                <Button asChild>
                  <a href="/report">Submit New Report</a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TrackReport;