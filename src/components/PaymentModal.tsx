import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/referral";

interface Props {
  open: boolean;
  onClose: () => void;
  plan: '1-role' | '3-roles';
  referralApplied: boolean;
  onPaymentComplete: (utr: string) => void;
}

export default function PaymentModal({ open, onClose, plan, referralApplied, onPaymentComplete }: Props) {
  const [utr, setUtr] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState<'pay' | 'verify'>('pay');

  const price = referralApplied ? PRICING[plan].referral : PRICING[plan].normal;
  const upiId = "alokgupta3994@oksbi";
  const upiLink = `upi://pay?pa=${upiId}&pn=Earny_in&am=${price}&cu=INR&tn=Earny+${PRICING[plan].label}+Plan`;

  const handleVerify = () => {
    if (!utr.trim() || utr.trim().length < 8) {
      setError("Please enter a valid UTR number (min 8 characters)");
      return;
    }
    onPaymentComplete(utr.trim());
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {step === 'pay' ? 'Complete Payment' : 'Verify Payment'}
          </DialogTitle>
        </DialogHeader>

        {step === 'pay' ? (
          <div className="space-y-5">
            <div className="text-center p-6 bg-secondary rounded-xl space-y-3">
              <p className="text-sm text-muted-foreground">Pay to UPI ID</p>
              <p className="text-lg font-bold font-mono text-foreground">{upiId}</p>
              <div className="w-48 h-48 mx-auto bg-white rounded-lg flex items-center justify-center p-2">
                <QRCodeSVG value={upiLink} size={176} level="H" />
              </div>
              <p className="text-2xl font-bold text-foreground mt-1">₹{price}</p>
              <p className="text-xs text-muted-foreground">
                {PRICING[plan].label} • {referralApplied ? 'Referral Price' : 'Standard Price'}
              </p>
            </div>
            <Button className="w-full gradient-primary text-primary-foreground" onClick={() => setStep('verify')}>
              I have completed payment
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter your UTR/Transaction Reference Number to verify payment.
            </p>
            <Input
              placeholder="Enter UTR Number"
              value={utr}
              onChange={(e) => { setUtr(e.target.value); setError(""); }}
              className="font-mono"
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
            <Button className="w-full gradient-primary text-primary-foreground" onClick={handleVerify}>
              Verify & Continue
            </Button>
            <button onClick={() => setStep('pay')} className="text-xs text-muted-foreground underline w-full text-center">
              Go back
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
