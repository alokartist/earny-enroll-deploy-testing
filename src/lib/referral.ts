import { supabase } from "@/integrations/supabase/client";

export interface CustomerData {
  id: string;
  name: string;
  email: string;
  phone: string;
  selectedPlan: '1-role' | '3-roles';
  referralCode: string | null;
  maxReferrals: number;
  totalReferrals: number;
  hasUsedReferral: boolean;
  utrNumber: string;
  paymentStatus: 'pending' | 'verified' | 'failed' | 'none';
}

export const PRICING = {
  '1-role': { normal: 299, referral: 199, label: '1 Role' },
  '3-roles': { normal: 399, referral: 299, label: '3 Roles' },
} as const;

export function generateReferralCode(firstName: string): string {
  const digits = Math.floor(100 + Math.random() * 900);
  return firstName.toUpperCase() + digits;
}

export async function validateReferralCode(code: string): Promise<{ valid: boolean; error?: string }> {
  const { data, error } = await supabase
    .from('referral_codes')
    .select('*')
    .eq('code', code.toUpperCase())
    .maybeSingle();

  if (error) return { valid: false, error: 'Something went wrong. Try again.' };
  if (!data) return { valid: false, error: 'Invalid referral code' };
  if (data.total_referrals >= data.max_referrals)
    return { valid: false, error: 'This referral code has reached its limit' };
  return { valid: true };
}

export async function checkExistingUser(email: string, phone: string): Promise<boolean> {
  const { data } = await supabase
    .from('customers')
    .select('id')
    .or(`email.eq.${email},phone.eq.${phone}`)
    .limit(1);

  return (data && data.length > 0) || false;
}

export async function completePurchase(data: {
  name: string;
  email: string;
  phone: string;
  plan: '1-role' | '3-roles';
  referralCodeUsed: string | null;
  utrNumber: string;
  userId?: string;
}): Promise<CustomerData> {
  const firstName = data.name.trim().split(' ')[0];
  const usedReferral = !!data.referralCodeUsed;
  const price = usedReferral ? PRICING[data.plan].referral : PRICING[data.plan].normal;

  // Find referrer if referral code was used
  let referrerId: string | null = null;
  if (data.referralCodeUsed) {
    const { data: referralData } = await supabase
      .from('referral_codes')
      .select('customer_id, total_referrals')
      .eq('code', data.referralCodeUsed.toUpperCase())
      .single();

    if (referralData) {
      referrerId = referralData.customer_id;
      // Increment referral count
      await supabase
        .from('referral_codes')
        .update({ total_referrals: referralData.total_referrals + 1 })
        .eq('customer_id', referralData.customer_id);
    }
  }

  // Create customer
  const { data: customer, error: custError } = await supabase
    .from('customers')
    .insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      selected_plan: data.plan,
      has_used_referral: usedReferral,
      referred_by: referrerId,
      ...(data.userId ? { user_id: data.userId } : {}),
    })
    .select()
    .single();

  if (custError || !customer) throw new Error(custError?.message || 'Failed to create customer');

  // Create payment record
  await supabase.from('payments').insert({
    customer_id: customer.id,
    utr_number: data.utrNumber,
    amount: price,
    plan: data.plan,
    referral_applied: usedReferral,
    status: 'pending',
  });

  // Generate referral code ONLY if user did NOT use a referral
  let referralCode: string | null = null;
  let maxReferrals = 0;
  if (!usedReferral) {
    referralCode = generateReferralCode(firstName);
    maxReferrals = firstName.length;

    await supabase.from('referral_codes').insert({
      customer_id: customer.id,
      code: referralCode,
      max_referrals: maxReferrals,
      total_referrals: 0,
    });
  }

  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    selectedPlan: data.plan,
    referralCode,
    maxReferrals,
    totalReferrals: 0,
    hasUsedReferral: usedReferral,
    utrNumber: data.utrNumber,
    paymentStatus: 'pending',
  };
}
