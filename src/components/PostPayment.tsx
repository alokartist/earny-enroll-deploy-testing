import { CustomerData } from "@/lib/referral";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  user: CustomerData;
}

// Google Form links for different plans
const FORM_LINKS = {
  '1-role': 'https://forms.gle/DeGo71HZ4ym2uoj89', // Replace with your 1-role form link
  '3-roles': 'https://forms.gle/GsHKEwiaTiCShsBa8', // Replace with your 3-roles form link
} as const;

export default function PostPayment({ user }: Props) {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const copyCode = () => {
    if (user.referralCode) {
      navigator.clipboard.writeText(user.referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleContinue = () => {
    const formLink = FORM_LINKS[user.selectedPlan];
    console.log('Selected plan:', user.selectedPlan);
    console.log('Form link:', formLink);
    if (formLink) {
      window.open(formLink, '_blank');
    } else {
      console.error('No form link found for plan:', user.selectedPlan);
      // Fallback to internships page
      navigate("/internships");
    }
  };

  return (
    <div className="max-w-lg mx-auto text-center space-y-6 py-12 px-4">
      <div className="w-16 h-16 mx-auto rounded-full gradient-primary flex items-center justify-center">
        <Check className="h-8 w-8 text-primary-foreground" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-foreground">Payment Submitted!</h2>
        <p className="text-muted-foreground mt-2">
          Your payment is pending verification. We'll notify you shortly.
        </p>
      </div>

      <div className="bg-card border rounded-xl p-5 text-left space-y-2">
        <p className="text-sm"><span className="text-muted-foreground">Plan:</span> <span className="font-semibold text-foreground">{user.selectedPlan === '1-role' ? '1 Role' : '3 Roles'}</span></p>
        <p className="text-sm"><span className="text-muted-foreground">UTR:</span> <span className="font-mono text-foreground">{user.utrNumber}</span></p>
        <p className="text-sm"><span className="text-muted-foreground">Status:</span> <span className="font-semibold text-primary">Pending Verification, You will be notified once verified via email</span></p>
      </div>

      {user.referralCode && (
        <div className="bg-accent border border-primary/20 rounded-xl p-5 space-y-3">
          <p className="text-sm font-semibold text-accent-foreground">🎉 Your Referral Code</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl font-bold font-mono tracking-widest text-foreground">{user.referralCode}</span>
            <button onClick={copyCode} className="p-2 hover:bg-secondary rounded-lg transition-colors">
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
            </button>
          </div>
          <p className="text-xs text-muted-foreground">
            Refer up to {user.maxReferrals} people • {user.totalReferrals}/{user.maxReferrals} used
          </p>
        </div>
      )}

      <button
        onClick={handleContinue}
        className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm"
      >
        Continue to Application →
      </button>
    </div>
  );
}
