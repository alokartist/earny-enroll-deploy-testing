import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, Pencil, Compass, Rocket } from "lucide-react";

const resources = [
  {
    icon: FileText,
    title: "Resume Building",
    desc: "Create a compelling resume that stands out to employers",
    items: ["Resume templates for different industries", "Action words and phrases guide", "ATS-friendly formatting tips", "Student resume examples"],
  },
  {
    icon: Pencil,
    title: "Interview Prep",
    desc: "Master the art of interviewing with our comprehensive guides",
    items: ["Common interview questions", "STAR method framework", "Technical interview tips", "Virtual interview best practices"],
  },
  {
    icon: Compass,
    title: "Career Guidance",
    desc: "Explore different career paths and find your passion",
    items: ["Industry overview guides", "Skill development roadmaps", "Networking strategies", "Career transition tips"],
  },
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          Student <span className="text-primary">Resources</span>
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Everything you need to succeed in your internship search and career journey.
        </p>
      </section>

      {/* Resource Cards */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6 mb-16">
          {resources.map((r) => (
            <div key={r.title} className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                <r.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{r.title}</h3>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
              <ul className="space-y-1.5">
                {r.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-lg mx-auto text-center space-y-4">
          <div className="h-16 w-16 mx-auto bg-secondary rounded-full flex items-center justify-center">
            <Rocket className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Resources Coming Soon</h2>
          <p className="text-muted-foreground text-sm">
            We're working hard to bring you comprehensive career resources, guides, and tools. Stay tuned for amazing content that will help accelerate your career journey!
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
