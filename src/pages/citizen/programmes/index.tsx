/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Search, 
  Filter, 
  Info, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Shield,
  BookOpen,
  Heart,
  Zap
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Input } from "../../../components/ui/Input";

export function ProgrammesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const programmes = [
    {
      id: "PROG-001",
      title: "Food Security Grant",
      description: "Monthly food subsidy for low-income families to ensure nutritional security.",
      category: "Nutrition",
      status: "Active",
      eligibility: "Income < ₹10,000/month",
      icon: <Heart className="w-6 h-6 text-error" />,
      enrolled: true
    },
    {
      id: "PROG-002",
      title: "Primary Education Support",
      description: "Financial assistance for school supplies and uniforms for children aged 5-14.",
      category: "Education",
      status: "Active",
      eligibility: "Children enrolled in public school",
      icon: <BookOpen className="w-6 h-6 text-primary" />,
      enrolled: false
    },
    {
      id: "PROG-003",
      title: "Clean Energy Initiative",
      description: "Subsidized LPG connections and solar lamp distribution for rural households.",
      category: "Energy",
      status: "Active",
      eligibility: "Rural household status",
      icon: <Zap className="w-6 h-6 text-warning" />,
      enrolled: false
    },
    {
      id: "PROG-004",
      title: "Health Protection Scheme",
      description: "Comprehensive health insurance coverage for all family members.",
      category: "Health",
      status: "Active",
      eligibility: "Registered families",
      icon: <Shield className="w-6 h-6 text-success" />,
      enrolled: true
    }
  ];

  const filteredProgrammes = programmes.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Social Programmes</h1>
          <p className="text-text-muted mt-1">Explore and apply for social protection programmes available to you.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <Input 
            placeholder="Search programmes..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProgrammes.map((programme) => (
          <Card key={programme.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="p-2 rounded-lg bg-background border border-border">
                  {programme.icon}
                </div>
                <Badge variant={programme.enrolled ? "success" : "default"}>
                  {programme.enrolled ? "Enrolled" : "Available"}
                </Badge>
              </div>
              <CardTitle className="text-xl">{programme.title}</CardTitle>
              <p className="text-sm text-text-muted line-clamp-2 mt-2">
                {programme.description}
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Info className="w-4 h-4 text-primary" />
                  <span className="font-medium">Eligibility:</span>
                  <span className="text-text-muted">{programme.eligibility}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="font-medium">Category:</span>
                  <span className="text-text-muted">{programme.category}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              {programme.enrolled ? (
                <Button variant="outline" className="w-full gap-2">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button className="w-full gap-2">
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredProgrammes.length === 0 && (
        <div className="text-center py-20 bg-surface rounded-2xl border border-dashed border-border">
          <Search className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold">No programmes found</h3>
          <p className="text-text-muted">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
