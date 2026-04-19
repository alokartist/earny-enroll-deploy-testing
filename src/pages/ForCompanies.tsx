import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Building2, Users, FileText, Palette, Briefcase, Settings, Plus } from "lucide-react";

const steps = [
  { label: "Company Information", icon: Building2 },
  { label: "Contact Details", icon: Users },
  { label: "Company Document", icon: FileText },
  { label: "Company Culture", icon: Palette },
  { label: "Internship Programs", icon: Briefcase },
  { label: "Requirements & Preferences", icon: Settings },
  { label: "Additional Information", icon: Plus },
];

const industries = ["Technology", "E-Commerce", "Finance", "Healthcare", "Education", "Marketing", "Design", "Other"];
const companySizes = ["1-10", "11-50", "51-200", "201-500", "500+"];

export default function ForCompanies() {
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();
  const [form, setForm] = useState({
    companyName: "", industry: "", companySize: "", foundedYear: "", website: "",
    contactName: "", contactEmail: "", contactPhone: "", contactRole: "",
    description: "", culture: "", internshipTitle: "", internshipDescription: "",
    requirements: "", preferences: "", additionalInfo: "",
  });

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const handleSubmit = () => {
    toast({ title: "Application submitted!", description: "We'll review your details and get back to you within 48 hours." });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Partner with <span className="text-primary">Earny</span>
          </h1>
          <p className="text-muted-foreground mt-2">Connect with talented students and build your future workforce</p>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8 overflow-x-auto pb-2">
          {steps.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className="flex flex-col items-center gap-1 min-w-[80px]"
            >
              <div className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors ${
                idx === currentStep ? "bg-primary text-primary-foreground" : idx < currentStep ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"
              }`}>
                <s.icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] text-muted-foreground text-center leading-tight">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full bg-secondary rounded-full h-1.5 mb-8">
          <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} />
        </div>

        {/* Form content */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              {(() => { const Icon = steps[currentStep].icon; return <Icon className="h-5 w-5 text-primary" />; })()}
              Step {currentStep + 1}: {steps[currentStep].label}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Please fill out all required fields to continue</p>
          </div>

          {currentStep === 0 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground">Company Name *</label>
                <Input placeholder="Your Company Name" value={form.companyName} onChange={(e) => update("companyName", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Industry *</label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.industry} onChange={(e) => update("industry", e.target.value)}>
                  <option value="">Select Industry</option>
                  {industries.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Company Size *</label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.companySize} onChange={(e) => update("companySize", e.target.value)}>
                  <option value="">Select Size</option>
                  {companySizes.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Founded Year</label>
                <Input placeholder="2020" value={form.foundedYear} onChange={(e) => update("foundedYear", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-foreground">Company Website</label>
                <Input placeholder="https://yourcompany.com" value={form.website} onChange={(e) => update("website", e.target.value)} />
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-foreground">Contact Person Name *</label>
                <Input placeholder="Full Name" value={form.contactName} onChange={(e) => update("contactName", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Email *</label>
                <Input type="email" placeholder="email@company.com" value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Phone</label>
                <Input placeholder="+91 XXXXXXXXXX" value={form.contactPhone} onChange={(e) => update("contactPhone", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Role/Designation</label>
                <Input placeholder="e.g. HR Manager" value={form.contactRole} onChange={(e) => update("contactRole", e.target.value)} />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <label className="text-sm font-semibold text-foreground">Company Description *</label>
              <textarea className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Tell us about your company..." value={form.description} onChange={(e) => update("description", e.target.value)} />
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <label className="text-sm font-semibold text-foreground">Company Culture</label>
              <textarea className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Describe your company culture, values, and work environment..." value={form.culture} onChange={(e) => update("culture", e.target.value)} />
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground">Internship Title *</label>
                <Input placeholder="e.g. Frontend Developer Intern" value={form.internshipTitle} onChange={(e) => update("internshipTitle", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Internship Description *</label>
                <textarea className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Describe the internship role, responsibilities, and what interns will learn..." value={form.internshipDescription} onChange={(e) => update("internshipDescription", e.target.value)} />
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground">Requirements</label>
                <textarea className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Skills, qualifications, or experience required..." value={form.requirements} onChange={(e) => update("requirements", e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Preferences</label>
                <textarea className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Any preferences for intern candidates..." value={form.preferences} onChange={(e) => update("preferences", e.target.value)} />
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div>
              <label className="text-sm font-semibold text-foreground">Additional Information</label>
              <textarea className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Anything else you'd like us to know..." value={form.additionalInfo} onChange={(e) => update("additionalInfo", e.target.value)} />
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>
              Previous
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button className="gradient-primary text-primary-foreground" onClick={() => setCurrentStep(currentStep + 1)}>
                Next
              </Button>
            ) : (
              <Button className="gradient-primary text-primary-foreground" onClick={handleSubmit}>
                Submit Application
              </Button>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
