import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Download, FileText, Search } from "lucide-react";

// Mock data for archives - in a real implementation this would come from the database
const archiveItems = [
  {
    id: 1,
    title: "GDRF Newsletter - December 2024",
    type: "Newsletter",
    date: "2024-12-01",
    description: "Year-end recap of our community programs and achievements",
    fileUrl: "#",
    size: "2.3 MB"
  },
  {
    id: 2,
    title: "Annual Report 2024",
    type: "Report",
    date: "2024-11-15",
    description: "Comprehensive overview of GDRF's impact and financial transparency",
    fileUrl: "#",
    size: "5.1 MB"
  },
  {
    id: 3,
    title: "Computer Centre Launch Documentation",
    type: "Documentation",
    date: "2024-10-20",
    description: "Official launch materials and program guidelines",
    fileUrl: "#",
    size: "1.8 MB"
  },
  {
    id: 4,
    title: "GDRF Newsletter - September 2024",
    type: "Newsletter",
    date: "2024-09-01",
    description: "Quarterly update on disaster response initiatives",
    fileUrl: "#",
    size: "2.1 MB"
  },
  {
    id: 5,
    title: "Skills Development Program Guidelines",
    type: "Documentation",
    date: "2024-08-15",
    description: "Comprehensive guide for community skills training programs",
    fileUrl: "#",
    size: "3.2 MB"
  },
  {
    id: 6,
    title: "GDRF Newsletter - June 2024",
    type: "Newsletter",
    date: "2024-06-01",
    description: "Community upliftment success stories and new partnerships",
    fileUrl: "#",
    size: "2.5 MB"
  },
];

const categories = ["All", "Newsletter", "Report", "Documentation"];

export default function Archives() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = archiveItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Newsletter":
        return <FileText className="h-5 w-5" />;
      case "Report":
        return <FileText className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "Newsletter":
        return "bg-blue-100 text-blue-800";
      case "Report":
        return "bg-green-100 text-green-800";
      case "Documentation":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Archives
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access our historical documents, newsletters, reports, and important organizational materials
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search archives..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredItems.length} of {archiveItems.length} items
          </p>
        </div>

        {/* Archives Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getTypeIcon(item.type)}
                    <Badge className={`${getTypeBadgeColor(item.type)} text-xs`}>
                      {item.type}
                    </Badge>
                  </div>
                  <span className="text-sm text-gray-500">{item.size}</span>
                </div>
                <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays className="h-4 w-4" />
                    <span>{new Date(item.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      // In a real implementation, this would download the actual file
                      alert(`Download functionality will be implemented for: ${item.title}`);
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results Message */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No archives found</h3>
            <p className="text-gray-500">
              Try adjusting your search terms or filter criteria
            </p>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-16 bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Our Archives</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Document Types</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-800 text-xs">Newsletter</Badge>
                  <span>Quarterly and monthly updates</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800 text-xs">Report</Badge>
                  <span>Annual reports and impact assessments</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge className="bg-purple-100 text-purple-800 text-xs">Documentation</Badge>
                  <span>Program guidelines and policies</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Access Information</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• All documents are available for public download</li>
                <li>• Files are provided in PDF format for universal access</li>
                <li>• Historical documents dating back to 2020 are available</li>
                <li>• New materials are added quarterly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}