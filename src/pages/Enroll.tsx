import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, GraduationCap, Sparkles, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import {
  COURSE_PRICING,
  calculatePrice,
  type Duration,
} from "@/lib/enrollment";

type Step = "form" | "payment" | "verify" | "success";

const COMPARISON_ROWS: { label: string; two: string | boolean; three: string | boolean }[] = [
  { label: "Mentor access", two: "2 months", three: "3 months" },
  { label: "Curated role applications", two: true, three: true },
  { label: "Resume + LinkedIn review", two: true, three: true },
  { label: "Mock interviews", two: false, three: true },
  { label: "Offer negotiation support", two: false, three: true },
  { label: "Placement success rate", two: "Good", three: "Highest" },
];

export default function Enroll() {
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("form");
  const [submitting, setSubmitting] = useState(false);
  const [enrollmentId, setEnrollmentId] = useState<string | null>(null);
  const [utr, setUtr] = useState("");
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    college: "",
    address: "",
    state: "",
    pincode: "",
    phone: "",
    email: "",
    duration: "3-months" as Duration,
  });

  // Prefill email when user available
  useEffect(() => {
    if (user?.email && !form.email) {
      setForm((p) => ({ ...p, email: user.email ?? "" }));
    }
  }, [user, form.email]);

  const price = calculatePrice(form.duration);
  const upiId = "alokgupta3994@oksbi";
  const upiLink = `upi://pay?pa=${upiId}&pn=Earny&am=${price.final}&cu=INR&tn=Earny+Course+Enrollment`;

  const setField = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.college.trim()) return "College is required";
    if (!form.address.trim()) return "Address is required";
    if (!form.state.trim()) return "State is required";
    if (!/^\d{6}$/.test(form.pincode)) return "Enter a valid 6-digit pincode";
    if (!/^\d{10}$/.test(form.phone)) return "Enter a valid 10-digit phone";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Invalid email";
    return null;
  };

  const handleSubmitForm = async () => {
    const err = validateForm();
    if (err) {
      toast({ title: "Validation error", description: err, variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase
      .from("enrollments")
      .insert({
        name: form.name.trim(),
        college: form.college.trim(),
        address: form.address.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),
        phone: form.phone.trim(),
        email: form.email.trim().toLowerCase(),
        duration: form.duration,
        role_count: "1-role", // legacy required column; not user-selected anymore
        price: price.final,
        original_price: price.final,
      })
      .select("id")
      .single();
    setSubmitting(false);
    if (error || !data) {
      toast({ title: "Error", description: error?.message ?? "Failed", variant: "destructive" });
      return;
    }
    setEnrollmentId(data.id);
    setStep("payment");
  };

  const handleVerifyPayment = async () => {
    if (utr.trim().length < 8) {
      toast({ title: "Invalid UTR", description: "Min 8 characters", variant: "destructive" });
      return;
    }
    if (!enrollmentId) return;
    setSubmitting(true);
    const { error } = await supabase.from("enrollment_payments").insert({
      enrollment_id: enrollmentId,
      utr_number: utr.trim(),
      amount: price.final,
      status: "pending",
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    setStep("success");
  };

  const copyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Auth gate
  if (!loading && !user) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-20 max-w-md">
          <div className="bg-card border rounded-2xl p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl gradient-primary flex items-center justify-center">
              <Lock className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Login required</h1>
              <p className="text-muted-foreground mt-2 text-sm">
                Please log in or sign up to enroll in the course.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button className="flex-1 gradient-primary text-primary-foreground" onClick={() => navigate("/signup")}>
                Sign Up
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-primary mb-4">
            <GraduationCap className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground">Course Enrollment</h1>
          <p className="text-muted-foreground mt-2">
            Flat ₹2,500/month. Pick your duration, fill your details, and pay to enroll.
          </p>
        </div>

        {step === "form" && (
          <div className="space-y-8">
            {/* Duration cards */}
            <section>
              <h2 className="text-lg font-bold text-foreground mb-4">Choose Duration</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {(Object.keys(COURSE_PRICING) as Duration[]).map((d) => {
                  const p = COURSE_PRICING[d];
                  const selected = form.duration === d;
                  return (
                    <button
                      key={d}
                      onClick={() => setField("duration", d)}
                      className={`relative text-left rounded-2xl border-2 p-6 transition-all ${
                        selected
                          ? "border-primary shadow-card-popular bg-card"
                          : "border-border hover:border-primary/40 bg-card"
                      }`}
                    >
                      {p.recommended && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow">
                          <Sparkles className="h-3 w-3" /> Highly Recommended
                        </span>
                      )}
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold text-foreground">{p.label}</h3>
                        {selected && (
                          <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-full">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold text-foreground">₹{p.price.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        ₹{p.monthlyRate.toLocaleString()}/month × {p.months} months
                      </p>
                      <ul className="mt-4 space-y-2">
                        {p.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2 text-sm text-foreground">
                            <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Comparison */}
            <section className="bg-card border rounded-2xl p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">2 Months vs 3 Months</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 font-semibold text-muted-foreground">Feature</th>
                      <th className="text-center py-3 font-semibold text-foreground">2 Months</th>
                      <th className="text-center py-3 font-semibold text-primary">
                        3 Months <span className="text-[10px] font-bold ml-1">★</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.label} className="border-b border-border/50 last:border-0">
                        <td className="py-3 text-muted-foreground">{row.label}</td>
                        <td className="py-3 text-center">
                          {typeof row.two === "boolean" ? (
                            row.two ? (
                              <Check className="h-4 w-4 text-success mx-auto" />
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )
                          ) : (
                            <span className="text-foreground">{row.two}</span>
                          )}
                        </td>
                        <td className="py-3 text-center">
                          {typeof row.three === "boolean" ? (
                            row.three ? (
                              <Check className="h-4 w-4 text-success mx-auto" />
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )
                          ) : (
                            <span className="font-semibold text-foreground">{row.three}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td className="py-3 font-semibold text-foreground">Total Price</td>
                      <td className="py-3 text-center font-bold text-foreground">₹5,000</td>
                      <td className="py-3 text-center font-bold text-primary">₹7,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Price summary */}
            <section className="gradient-primary rounded-2xl p-6 text-primary-foreground">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-sm opacity-90">Total Payable</p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-4xl font-extrabold">₹{price.final.toLocaleString()}</span>
                  </div>
                  <p className="text-xs mt-1 opacity-90">
                    ₹{price.monthlyRate.toLocaleString()}/month × {price.months} months
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-90">{COURSE_PRICING[form.duration].label}</p>
                </div>
              </div>
            </section>

            {/* Personal details */}
            <section className="bg-card border rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-foreground">Your Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Full Name</Label>
                  <Input value={form.name} onChange={(e) => setField("name", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>College</Label>
                  <Input value={form.college} onChange={(e) => setField("college", e.target.value)} />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Address</Label>
                  <Textarea rows={2} value={form.address} onChange={(e) => setField("address", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>State</Label>
                  <Input value={form.state} onChange={(e) => setField("state", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Pincode</Label>
                  <Input maxLength={6} value={form.pincode} onChange={(e) => setField("pincode", e.target.value.replace(/\D/g, ""))} />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone Number</Label>
                  <Input maxLength={10} value={form.phone} onChange={(e) => setField("phone", e.target.value.replace(/\D/g, ""))} />
                </div>
                <div className="space-y-1.5">
                  <Label>Email Address</Label>
                  <Input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} />
                </div>
              </div>
              <Button
                onClick={handleSubmitForm}
                disabled={submitting}
                className="w-full gradient-primary text-primary-foreground"
                size="lg"
              >
                {submitting ? "Submitting..." : `Continue to Payment • ₹${price.final.toLocaleString()}`}
              </Button>
            </section>
          </div>
        )}

        {step === "payment" && (
          <div className="bg-card border rounded-2xl p-8 max-w-md mx-auto space-y-5">
            <h2 className="text-xl font-bold text-foreground text-center">Complete Payment</h2>
            <div className="text-center p-6 bg-secondary rounded-xl space-y-3">
              <p className="text-sm text-muted-foreground">Pay to UPI ID</p>
              <button onClick={copyUpi} className="flex items-center gap-2 mx-auto font-mono font-bold text-foreground">
                {upiId}
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
              </button>
              <div className="w-48 h-48 mx-auto bg-white rounded-lg flex items-center justify-center p-2">
                <QRCodeSVG value={upiLink} size={176} level="H" />
              </div>
              <p className="text-2xl font-bold text-foreground">₹{price.final.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">
                {COURSE_PRICING[form.duration].label}
              </p>
            </div>
            <Button className="w-full gradient-primary text-primary-foreground" onClick={() => setStep("verify")}>
              I have completed payment
            </Button>
          </div>
        )}

        {step === "verify" && (
          <div className="bg-card border rounded-2xl p-8 max-w-md mx-auto space-y-4">
            <h2 className="text-xl font-bold text-foreground text-center">Verify Payment</h2>
            <p className="text-sm text-muted-foreground text-center">
              Enter your UTR / Transaction Reference Number.
            </p>
            <Input
              placeholder="Enter UTR Number"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              className="font-mono"
            />
            <Button
              className="w-full gradient-primary text-primary-foreground"
              onClick={handleVerifyPayment}
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Verify & Continue"}
            </Button>
            <button
              onClick={() => setStep("payment")}
              className="text-xs text-muted-foreground underline w-full text-center"
            >
              Go back
            </button>
          </div>
        )}

        {step === "success" && (
          <div className="max-w-lg mx-auto text-center space-y-6 py-12">
            <div className="w-16 h-16 mx-auto rounded-full gradient-primary flex items-center justify-center">
              <Check className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Enrollment Submitted!</h2>
              <p className="text-muted-foreground mt-2">
                Your payment is pending verification. We'll confirm your enrollment shortly.
              </p>
            </div>
            <div className="bg-card border rounded-xl p-5 text-left space-y-2">
              <p className="text-sm">
                <span className="text-muted-foreground">Course:</span>{" "}
                <span className="font-semibold text-foreground">
                  {COURSE_PRICING[form.duration].label}
                </span>
              </p>
              <p className="text-sm">
                <span className="text-muted-foreground">Amount:</span>{" "}
                <span className="font-semibold text-foreground">₹{price.final.toLocaleString()}</span>
              </p>
              <p className="text-sm">
                <span className="text-muted-foreground">UTR:</span>{" "}
                <span className="font-mono text-foreground">{utr}</span>
              </p>
              <p className="text-sm">
                <span className="text-muted-foreground">Status:</span>{" "}
                <span className="font-semibold text-primary">Pending Verification</span>
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
