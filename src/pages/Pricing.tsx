import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import PricingCard from "@/components/PricingCard";
import ReferralInput from "@/components/ReferralInput";
import PaymentModal from "@/components/PaymentModal";
import PostPayment from "@/components/PostPayment";
import UserDetailsForm from "@/components/UserDetailsForm";
import { completePurchase, CustomerData } from "@/lib/referral";
import { Timer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";

type Step = "pricing" | "details" | "done";

export default function Pricing() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [selectedPlan, setSelectedPlan] = useState<"1-role" | "3-roles">("3-roles");
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("pricing");
  const [showPayment, setShowPayment] = useState(false);
  const [userInfo, setUserInfo] = useState<{ name: string; email: string; phone: string } | null>(null);
  const [completedUser, setCompletedUser] = useState<CustomerData | null>(null);

  const referralApplied = !!referralCode;

  const handleProceed = () => {
    if (!user) {
      toast({ title: "Please sign in first", description: "You need an account to purchase a plan.", variant: "destructive" });
      navigate("/login");
      return;
    }
    setStep("details");
  };

  const handleUserSubmit = (data: { name: string; email: string; phone: string }) => {
    setUserInfo(data);
    setShowPayment(true);
  };

  const handlePaymentComplete = async (utr: string) => {
    if (!userInfo || !user) return;
    try {
      const result = await completePurchase({
        name: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
        plan: selectedPlan,
        referralCodeUsed: referralCode,
        utrNumber: utr,
        userId: user.id,
      });
      setCompletedUser(result);
      setShowPayment(false);
      setStep("done");
    } catch (err: any) {
      console.error("Purchase failed:", err);
      toast({ title: "Purchase failed", description: err.message, variant: "destructive" });
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;
  }

  if (step === "done" && completedUser) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <PostPayment user={completedUser} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-12 sm:py-20">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
            <Timer className="h-3.5 w-3.5" />
            Limited Summer Offer
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground">Choose Your Plan</h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            Get matched with top companies. Start your career journey today.
          </p>
        </div>

        {step === "pricing" && (
          <>
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              <PricingCard plan="1-role" referralApplied={referralApplied} selected={selectedPlan === "1-role"} onSelect={() => setSelectedPlan("1-role")} />
              <PricingCard plan="3-roles" popular referralApplied={referralApplied} selected={selectedPlan === "3-roles"} onSelect={() => setSelectedPlan("3-roles")} />
            </div>
            <div className="mb-8">
              <ReferralInput applied={referralApplied} onApply={(code) => setReferralCode(code)} onRemove={() => setReferralCode(null)} />
            </div>
            <button onClick={handleProceed} className="w-full py-4 rounded-xl gradient-primary text-primary-foreground font-bold text-base transition-transform hover:scale-[1.01] active:scale-[0.99]">
              Continue with {selectedPlan === "1-role" ? "1 Role" : "3 Roles"} →
            </button>
          </>
        )}

        {step === "details" && (
          <div className="max-w-md mx-auto">
            <h2 className="text-xl font-bold text-foreground mb-1">Your Details</h2>
            <p className="text-sm text-muted-foreground mb-6">We need a few details to proceed.</p>
            <UserDetailsForm onSubmit={handleUserSubmit} />
            <button onClick={() => setStep("pricing")} className="mt-4 text-xs text-muted-foreground underline w-full text-center">
              ← Back to pricing
            </button>
          </div>
        )}
      </div>

      <PaymentModal open={showPayment} onClose={() => setShowPayment(false)} plan={selectedPlan} referralApplied={referralApplied} onPaymentComplete={handlePaymentComplete} />
      <Footer />
    </div>
  );
}
