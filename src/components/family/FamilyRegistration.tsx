/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Save,
  Users,
  Home,
  FileText,
  ClipboardCheck,
  User,
  Edit2
} from "lucide-react";
import { Button } from "../ui/Button";
import { Card, CardContent } from "../ui/Card";
import { Step1FamilyDetails } from "./registration/Step1FamilyDetails";
import { Step2FamilyMembers } from "./registration/Step2FamilyMembers";
import { Step3HouseDetails } from "./registration/Step3HouseDetails";
import { Step4Documents } from "./registration/Step4Documents";
import { Step5Review } from "./registration/Step5Review";
import { cn } from "../../lib/utils";
import { useSearchParams, useParams } from "react-router-dom";
import { familyService } from "./service";
import { Loader } from "../ui/Loader";
import { useAuthStore } from "../../store/authStore";

const STEPS = [
  { id: 1, title: "Family Details", icon: User },
  { id: 2, title: "Family Members", icon: Users },
  { id: 3, title: "House Details", icon: Home },
  { id: 4, title: "Documents", icon: FileText },
  { id: 5, title: "Review & Submit", icon: ClipboardCheck },
];

export function FamilyRegistration({ mode: propMode, familyId: propFamilyId }: { mode?: string, familyId?: string }) {
  const navigate = useNavigate();
  const { hasRole } = useAuthStore();
  const { uuid } = useParams();
  const [searchParams] = useSearchParams();
  const mode = propMode || searchParams.get("mode") || (uuid && uuid !== "new" ? "edit" : "create");
  const familyId = propFamilyId || searchParams.get("familyId") || (uuid && uuid !== "new" ? uuid : null);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!familyId);
  const [formData, setFormData] = useState({
    family: {
      head_first_name: "",
      head_last_name: "",
      head_middle_names: "",
      head_alias: "",
      head_national_id: "12345678901234", // Mocked for now
      head_mothers_maiden_name: "",
      head_date_of_birth: "",
      head_sex: "",
      phone: "",
      email: "",
      household_size: 1,
      vulnerability_flag: false,
      payment_option: "",
      address_line_1: "",
      address_line_2: "",
      parish_ward: "",
      district: "",
      postal_code: "",
      area_classification: "",
      directions_to_house: "",
    },
    members: [],
    house: {
      dwelling_tenure: "",
      outer_wall_material: "",
      rooms_available: 0,
      weekly_family_spending: 0,
      has_landline: false,
      has_internet: false,
      pays_for_electricity: false,
      electricity_source: "",
      water_source: "",
      toilet_facility: "",
      is_shared_toilet: false,
      has_car: false,
      has_bike: false,
      has_laptop: false,
      has_desktop: false,
      has_washing_machine: false,
      has_refrigerator: false,
      has_ac: false,
      has_gas_stove: false,
      has_electric_stove: false,
      has_fan: false,
      has_water_heater: false,
      has_smartphone: false,
    },
    documents: [],
  });

  React.useEffect(() => {
    if (familyId) {
      const fetchFamily = async () => {
        try {
          const data = await familyService.getFamilyById(familyId);
          // Map data to formData structure
          setFormData({
            family: {
              head_first_name: data.head_first_name || "",
              head_last_name: data.head_last_name || "",
              head_middle_names: "",
              head_alias: "",
              head_national_id: data.head_national_id || "",
              head_mothers_maiden_name: "",
              head_date_of_birth: "",
              head_sex: "",
              phone: data.phone || "",
              email: data.email || "",
              household_size: data.household_size || 1,
              vulnerability_flag: false,
              payment_option: "",
              address_line_1: data.address_line_1 || "",
              address_line_2: "",
              parish_ward: "",
              district: data.district || "",
              postal_code: "",
              area_classification: "",
              directions_to_house: "",
            },
            members: data.members || [],
            house: {
              dwelling_tenure: "",
              outer_wall_material: "",
              rooms_available: 0,
              weekly_family_spending: 0,
              has_landline: false,
              has_internet: false,
              pays_for_electricity: false,
              electricity_source: "",
              water_source: "",
              toilet_facility: "",
              is_shared_toilet: false,
              has_car: false,
              has_bike: false,
              has_laptop: false,
              has_desktop: false,
              has_washing_machine: false,
              has_refrigerator: false,
              has_ac: false,
              has_gas_stove: false,
              has_electric_stove: false,
              has_fan: false,
              has_water_heater: false,
              has_smartphone: false,
            },
            documents: [],
          });
          
          if (mode === "add-member") {
            setCurrentStep(2);
          }
        } catch (error) {
          console.error("Failed to fetch family", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchFamily();
    }
  }, [familyId, mode]);

  const handleUpdate = (section: string, data: any) => {
    setFormData(prev => ({ ...prev, [section]: data }));
  };

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (mode === "edit" && familyId) {
        await familyService.updateFamily(familyId, formData);
      } else {
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
      
      if (hasRole("SuperAdmin") || hasRole("CaseWorker")) {
        navigate("/family");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Submission failed", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    if (isLoading) {
      return (
        <div className="flex h-64 items-center justify-center">
          <Loader className="h-8 w-8 text-primary" />
        </div>
      );
    }
    const isReadOnly = mode === "view";

    switch (currentStep) {
      case 1:
        return <Step1FamilyDetails data={formData.family} onUpdate={(data) => handleUpdate("family", data)} mode={mode as any} readOnly={isReadOnly} />;
      case 2:
        return <Step2FamilyMembers 
          members={formData.members} 
          onUpdate={(members) => handleUpdate("members", members)} 
          mode={mode as any}
          autoAdd={mode === "add-member"}
          readOnly={isReadOnly}
        />;
      case 3:
        return <Step3HouseDetails data={formData.house} onUpdate={(data) => handleUpdate("house", data)} mode={mode as any} readOnly={isReadOnly} />;
      case 4:
        return <Step4Documents documents={formData.documents} onUpdate={(docs) => handleUpdate("documents", docs)} mode={mode as any} readOnly={isReadOnly} />;
      case 5:
        return <Step5Review formData={formData} onEditStep={setCurrentStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-text">
          {mode === "edit" ? "Update Family Details" : mode === "add-member" ? "Add Family Member" : "Family Registration"}
        </h1>
        <p className="text-text-muted">
          {mode === "edit" ? "Review and update your family information." : mode === "add-member" ? "Add a new member to your family profile." : "Complete the following steps to register your family for social protection programmes."}
        </p>
      </div>

      {/* Progress Stepper */}
      <div className="relative flex justify-between">
        <div className="absolute top-5 left-0 h-0.5 w-full bg-slate-200 -z-10" />
        <div 
          className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500 -z-10" 
          style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          
          return (
            <div key={step.id} className="flex flex-col items-center gap-2">
              <div 
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300",
                  isActive ? "border-primary bg-primary text-white scale-110 shadow-lg shadow-primary/20" : 
                  isCompleted ? "border-primary bg-primary text-white" : 
                  "border-slate-200 bg-white text-slate-400"
                )}
              >
                {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
              </div>
              <span className={cn(
                "hidden md:block text-[10px] font-bold uppercase tracking-wider",
                isActive ? "text-primary" : "text-text-muted"
              )}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="mt-8">
        {renderStep()}
      </div>

      {/* Navigation Buttons */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-white/80 backdrop-blur-md p-4 z-50">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={handleBack} 
            disabled={currentStep === 1 || isSubmitting}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </Button>
          
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => navigate("/dashboard")} disabled={isSubmitting}>
              Save Draft
            </Button>
            {currentStep === STEPS.length ? (
              <Button onClick={handleSubmit} disabled={isSubmitting} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                {isSubmitting ? "Submitting..." : (
                  <>
                    <Save className="h-4 w-4" /> Submit Registration
                  </>
                )}
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-2">
                Next Step <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
