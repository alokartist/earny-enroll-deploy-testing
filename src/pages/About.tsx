import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedCounter from "@/components/AnimatedCounter";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground">
          About <span className="text-primary">Earny</span>
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Connecting talented students with genuine career opportunities. For students, by students – completely free.
        </p>
      </section>

      {/* Our Story + Mission */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-foreground">Our Story</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Earny was founded with a simple yet powerful mission: to bridge the gap between talented students and meaningful internship opportunities. We understand the challenges students face when trying to find their first professional experience.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Our platform is designed by students who have been through the same journey, ensuring we address real pain points and provide genuine value to both students and companies.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We believe that every student deserves access to quality opportunities regardless of their background, network, or university ranking.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
            <p className="text-muted-foreground text-sm">
              To democratize access to internship opportunities and help students kickstart their careers with meaningful experiences.
            </p>
            <ul className="space-y-3">
              {["100% Free for Students", "Quality Opportunities", "Student-Centric Approach"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 bg-card/50">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { end: 600, suffix: "+", label: "Students Helped" },
            { end: 4, suffix: "+", label: "Partner Companies" },
            { end: 95, suffix: "%", label: "Success Rate" },
            { end: 0, suffix: "", label: "Fake Listings" },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-2xl font-extrabold text-primary">
                <AnimatedCounter end={s.end} suffix={s.suffix} />
              </p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold text-foreground mb-8">What Sets Us Apart</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Transparency", desc: "No hidden fees, no fake listings. What you see is what you get." },
              { title: "Quality Over Quantity", desc: "We carefully vet every company and opportunity on our platform." },
              { title: "Community First", desc: "Built by students, for students. Your success is our success." },
            ].map((v) => (
              <div key={v.title} className="bg-card border border-border rounded-2xl p-6 text-left space-y-2">
                <h3 className="font-bold text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
