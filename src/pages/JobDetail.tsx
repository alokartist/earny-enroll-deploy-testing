import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, DollarSign, Clock, Users, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { internships } from "@/data/internships";
import { Button } from "@/components/ui/button";

export default function JobDetail() {
  const { id } = useParams();
  const job = internships.find((i) => i.id === Number(id));

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Job not found</h1>
          <Link to="/internships" className="text-primary underline">Browse all internships</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isExpired = new Date(job.deadline) < new Date();
  const deadlineDate = new Date(job.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <Link to="/internships" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to Jobs
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header card */}
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${job.type === "Remote" ? "bg-primary/20 text-primary" : "bg-secondary text-secondary-foreground"}`}>{job.type}</span>
                {isExpired ? (
                  <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded-full font-medium">Application Closed</span>
                ) : (
                  <span className="text-xs bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded-full font-medium">Open</span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold text-foreground">{job.title}</h1>
              <p className="text-primary font-semibold">{job.company}</p>
              <p className="text-sm text-muted-foreground">{job.companyDescription}</p>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> {job.stipend}</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.duration}</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {job.applicants} applicants</span>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-bold text-foreground">Job Description</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
              <h3 className="font-semibold text-foreground">Key Responsibilities:</h3>
              <ul className="space-y-1">
                {job.responsibilities.map((r, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">•</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply card */}
            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-foreground">Apply for this Position</h3>
              {isExpired ? (
                <div className="text-center space-y-2 py-4">
                  <Calendar className="h-10 w-10 mx-auto text-destructive" />
                  <p className="text-destructive font-semibold">Application Deadline Passed</p>
                  <p className="text-xs text-muted-foreground">Deadline was {deadlineDate}</p>
                  <p className="text-xs text-muted-foreground">{job.applicants} people applied for this position</p>
                </div>
              ) : (
                <Button asChild className="w-full gradient-primary text-primary-foreground font-bold">
                  <Link to="/pricing">Apply Now</Link>
                </Button>
              )}

              <div>
                <h4 className="font-semibold text-foreground mb-2">Skills Required</h4>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((s) => (
                    <span key={s} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">Application Deadline</h4>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-4 w-4" /> {deadlineDate}
                </p>
              </div>

              {isExpired && (
                <Button variant="destructive" className="w-full" disabled>Application Closed</Button>
              )}
            </div>

            {/* About company */}
            <div className="bg-card border border-border rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold text-foreground">About {job.company}</h3>
              <p className="text-sm text-muted-foreground">{job.companyDescription}</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
