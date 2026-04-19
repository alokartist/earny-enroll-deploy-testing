import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { checkExistingUser } from "@/lib/referral";

interface Props {
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
}

export default function UserDetailsForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setError("");
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("All fields are required"); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Invalid email address"); return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number"); return;
    }
    setLoading(true);
    const exists = await checkExistingUser(email, phone);
    setLoading(false);
    if (exists) {
      setError("This email or phone is already registered"); return;
    }
    onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim() });
  };

  return (
    <div className="space-y-4">
      <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Input placeholder="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Input placeholder="Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      {error && <p className="text-xs text-destructive">{error}</p>}
      <Button className="w-full gradient-primary text-primary-foreground" onClick={handle} disabled={loading}>
        {loading ? 'Checking...' : 'Proceed to Payment'}
      </Button>
    </div>
  );
}
