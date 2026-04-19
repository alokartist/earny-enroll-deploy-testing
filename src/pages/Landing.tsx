import { Link } from "react-router-dom";
import { ArrowRight, Users, CheckCircle, Building2, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedCounter from "@/components/AnimatedCounter";
import { internships } from "@/data/internships";

const stats = [
  { end: 600, suffix: "+", label: "Students Applied", icon: Users },
  { end: 100, suffix: "%", label: "Free Platform", icon: CheckCircle },
  { end: 4, suffix: "+", label: "Partner Companies", icon: Building2 },
];

const features = [
  { title: "Verified Companies", desc: "All our partner companies are verified and offer genuine opportunities" },
  { title: "Student-First Approach", desc: "Built by students, for students — we understand your needs" },
  { title: "Real Work Experience", desc: "Gain practical skills that matter in your career journey" },
];

const testimonials = [
  { text: "Unlike other platforms that charge hefty fees, Earny is completely free and genuine. I got selected for a designing internship with a great stipend. Highly recommended!", name: "Alok Kumar", role: "UI/UX Designer", college: "BIT MESRA" },
  { text: "I found my dream internship at a fintech startup through Earny. The process was so smooth, and the company was exactly as described. No fake promises, just real opportunities!", name: "Priya Sharma", role: "Computer Science Student", college: "SHEAT University" },
  { text: "The front-end internship I found through Earny has been incredible. The company treats interns like real team members, and I'm learning so much. Thank you Earny team!", name: "Devashish Kumar", role: "Front-End Developer", college: "BIT MESRA" },
];

export default function Landing() {
  const sortedInternships = [...internships].sort((a, b) => {
    const aExpired = new Date(a.deadline) < new Date();
    const bExpired = new Date(b.deadline) < new Date();
    return Number(aExpired) - Number(bExpired);
  });

  const featuredInternships = sortedInternships.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-14 sm:py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-foreground leading-tight">
            Internships Made Easy<br />
            <span className="text-primary">for Students</span>
          </h1>
          <p className="mt-4 text-lg text-primary font-semibold">0% Fees, 100% Real Work</p>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Connect with genuine companies looking for talented students. No fake listings, no hidden fees — just real opportunities for real growth.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/internships" className="inline-flex items-center gap-2 gradient-primary text-primary-foreground font-bold px-8 py-3.5 rounded-xl hover:scale-[1.02] transition-transform">
              Explore Internships <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

      {/* Stats with animated counters */}

        <div className="max-w-4xl mx-auto mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-6 text-center">
              <s.icon className="h-8 w-8 mx-auto text-primary mb-3" />
              <p className="text-3xl font-extrabold text-primary">
                <AnimatedCounter end={s.end} suffix={s.suffix} />
              </p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="text-center space-y-2">
              <CheckCircle className="h-8 w-8 mx-auto text-primary" />
              <h3 className="font-bold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Internships */}
      <section id="internships" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-foreground text-center mb-2">Find Your Perfect Internship</h2>
          <p className="text-center text-muted-foreground mb-10">Browse through hundreds of verified internship opportunities from top companies</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredInternships.map((i) => {
              const isExpired = new Date(i.deadline) < new Date();
              return (
                <Link to={`/job/${i.id}`} key={i.id} className="bg-card border border-border rounded-2xl p-5 space-y-3 hover:shadow-card-popular transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${i.type === "Remote" ? "bg-primary/20 text-primary" : "bg-secondary text-secondary-foreground"}`}>{i.type}</span>
                      {isExpired ? (
                        <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded-full font-medium">Expired</span>
                      ) : (
                        <span className="text-xs bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded-full font-medium">Open</span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{i.posted}</span>
                  </div>
                  <h3 className="font-bold text-foreground">{i.title}</h3>
                  <p className="text-sm text-primary font-medium">{i.company}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{i.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {i.skills.map((t) => (
                      <span key={t} className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                    <span>{i.location}</span>
                    <span>{i.stipend}</span>
                    <span>{i.duration}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link to="/internships" className="inline-flex items-center gap-2 border border-border text-foreground font-semibold px-8 py-3 rounded-xl hover:bg-secondary transition-colors">
              View All Internships <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-4 bg-card/50">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-foreground">About <span className="text-primary">Earny</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connecting talented students with genuine career opportunities. For students, by students – completely free.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-foreground text-center mb-10">Student Success Stories</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card border border-border rounded-2xl p-6 space-y-4">
                <Quote className="h-6 w-6 text-primary/40" />
                <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role} • {t.college}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-6 bg-card border border-border rounded-3xl p-10">
          <h2 className="text-2xl font-extrabold text-foreground">Ready to Start Your Success Story?</h2>
          <p className="text-muted-foreground">Join hundreds of students who've found their dream internships through Earny</p>
          <Link to="/pricing" className="inline-flex items-center gap-2 gradient-primary text-primary-foreground font-bold px-8 py-3.5 rounded-xl hover:scale-[1.02] transition-transform">
            Get Started Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
