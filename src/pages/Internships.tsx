import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { internships, categories } from "@/data/internships";

export default function Internships() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    let list = internships;
    if (activeCategory === "Open") {
      list = list.filter((i) => new Date(i.deadline) >= new Date());
    } else if (activeCategory === "Remote") {
      list = list.filter((i) => i.type === "Remote");
    } else if (activeCategory !== "All") {
      list = list.filter((i) => i.category.includes(activeCategory));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.company.toLowerCase().includes(q) ||
          i.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    return [...list].sort((a, b) => {
      const aExpired = new Date(a.deadline) < new Date();
      const bExpired = new Date(b.deadline) < new Date();
      return Number(aExpired) - Number(bExpired);
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-primary mb-2">All Internship Opportunities</h1>
          <p className="text-muted-foreground">Explore our complete collection of internship opportunities from leading companies</p>
        </div>

        {/* Search & Filters */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search internships, companies, or skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm text-foreground hover:bg-secondary transition-colors">
            <SlidersHorizontal className="h-4 w-4" />
            Filters ({internships.length})
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === c
                  ? "bg-primary text-primary-foreground"
                  : c === "Open"
                  ? "bg-primary/10 text-primary border border-primary/30 shadow-sm shadow-primary/10 hover:bg-primary/20"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="text-center text-sm text-primary mb-6">
          Showing {filtered.length} of {internships.length} internships
        </p>

        {/* Listings */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {filtered.map((i) => {
            const isExpired = new Date(i.deadline) < new Date();
            return (
              <Link to={`/job/${i.id}`} key={i.id} className="bg-card border border-border rounded-2xl p-5 space-y-3 hover:shadow-card-popular transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${i.type === "Remote" ? "bg-primary/20 text-primary" : i.type === "Hybrid" ? "bg-secondary text-secondary-foreground" : "bg-accent text-accent-foreground"}`}>{i.type}</span>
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

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No internships found matching your search.</p>
        )}
      </div>

      <Footer />
    </div>
  );
}
