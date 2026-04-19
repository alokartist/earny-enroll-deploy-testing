import { useState } from "react";
import { validateReferralCode } from "@/lib/referral";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  onApply: (code: string) => void;
  onRemove: () => void;
  applied: boolean;
}

export default function ReferralInput({ onApply, onRemove, applied }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    setError("");
    if (!code.trim()) { setError("Enter a referral code"); return; }
    setLoading(true);
    const result = await validateReferralCode(code.trim());
    setLoading(false);
    if (!result.valid) { setError(result.error || "Invalid code"); return; }
    onApply(code.trim().toUpperCase());
  };

  if (applied) {
    return (
      <div className="flex items-center justify-between bg-accent rounded-xl px-4 py-3">
        <span className="text-sm font-semibold text-accent-foreground">
          ✅ Referral Applied – ₹100 OFF unlocked
        </span>
        <button onClick={onRemove} className="text-xs text-muted-foreground underline">Remove</button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          placeholder="Enter Referral Code"
          value={code}
          onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(""); }}
          className="font-mono tracking-wider"
        />
        <Button onClick={handleApply} variant="outline" className="shrink-0" disabled={loading}>
          {loading ? 'Checking...' : 'Apply Code'}
        </Button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <p className="text-xs text-muted-foreground">🎯 Most selected candidates apply using referral</p>
    </div>
  );
}
