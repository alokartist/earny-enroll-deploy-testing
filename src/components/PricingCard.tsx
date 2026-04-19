import { Check, X } from "lucide-react";
import { PRICING } from "@/lib/referral";

interface PricingCardProps {
  plan: '1-role' | '3-roles';
  popular?: boolean;
  referralApplied: boolean;
  selected: boolean;
  onSelect: () => void;
}

const pricingFeatures = [
  {
    label: {
      '1-role': 'Apply for 1 curated role',
      '3-roles': 'Apply for 3 curated roles',
    },
    available: {
      '1-role': true,
      '3-roles': true,
    },
  },
  {
    label: {
      '1-role': 'Resume screening included',
      '3-roles': 'Priority resume screening',
    },
    available: {
      '1-role': true,
      '3-roles': true,
    },
  },
  {
    label: {
      '1-role': 'Direct recruiter connection',
      '3-roles': 'Direct recruiter connection',
    },
    available: {
      '1-role': false,
      '3-roles': true,
    },
  },
  {
    label: {
      '1-role': 'Interview preparation tips',
      '3-roles': 'Interview preparation tips',
    },
    available: {
      '1-role': false,
      '3-roles': true,
    },
  },
  {
    label: {
      '1-role': 'Mock interview session',
      '3-roles': 'Mock interview session',
    },
    available: {
      '1-role': false,
      '3-roles': true,
    },
  },
  {
    label: {
      '1-role': 'Personalized feedback',
      '3-roles': 'Personalized feedback',
    },
    available: {
      '1-role': false,
      '3-roles': true,
    },
  },
  {
    label: {
      '1-role': 'Referral code to share',
      '3-roles': 'Referral code to share',
    },
    available: {
      '1-role': false,
      '3-roles': true,
    },
  },
];

export default function PricingCard({ plan, popular, referralApplied, selected, onSelect }: PricingCardProps) {
  const pricing = PRICING[plan];
  const currentPrice = referralApplied ? pricing.referral : pricing.normal;
  const showSlash = referralApplied;

  return (
    <button
      onClick={onSelect}
      className={`relative flex flex-col rounded-2xl border-2 p-6 sm:p-8 text-left transition-all duration-300 w-full ${
        selected
          ? 'border-primary shadow-card-popular scale-[1.02]'
          : 'border-border shadow-card hover:shadow-card-popular'
      } ${popular ? 'gradient-card-popular' : 'bg-card'}`}
    >
      {popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
          🔥 Most Popular
        </span>
      )}

      <h3 className="text-lg font-bold text-foreground">
        {plan === '1-role' ? 'Basic' : 'Pro'}
      </h3>
      <p className="text-sm text-muted-foreground mt-1">{pricing.label}</p>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold text-foreground">₹{currentPrice}</span>
        {showSlash && (
          <span className="text-lg text-muted-foreground line-through">₹{pricing.normal}</span>
        )}
      </div>
      {showSlash && (
        <span className="text-xs font-semibold text-success mt-1">
          ₹{pricing.normal - pricing.referral} OFF with referral
        </span>
      )}

      <ul className="mt-6 space-y-2 flex-1">
        {pricingFeatures.map((feature) => {
          const isAvailable = feature.available[plan];
          return (
            <li key={feature.label[plan]} className="flex items-start gap-2 text-sm text-foreground/80">
              {isAvailable ? (
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              ) : (
                <X className="h-4 w-4 mt-0.5 shrink-0 text-destructive" />
              )}
              {feature.label[plan]}
            </li>
          );
        })}
      </ul>

      <div className={`mt-6 w-full py-3 rounded-xl text-center font-semibold text-sm transition-colors ${
        selected
          ? 'gradient-primary text-primary-foreground'
          : 'bg-secondary text-secondary-foreground'
      }`}>
        {selected ? 'Selected' : 'Select Plan'}
      </div>
    </button>
  );
}
