import { FeeBreakdown, PlanDetails, WhatsAppRates, AddonPricing, SetupFeesPricing } from "../types";

// Discount types
export interface DiscountValue {
  type: "percentage" | "fixed";
  value: number;
}

export type ItemDiscounts = Record<string, DiscountValue>;

// Connection fee tier type from breakdown
export interface ConnectionFeeTier {
  range: string;
  count: number;
  price: number;
  total: number;
  isSelected: boolean;
  tierName: string;
}

// Transaction fee tier type
export interface TransactionFeeTier {
  range: string;
  volume: number;
  rate: number;
  total: number;
}

// Marketing email tier type
export interface MarketingEmailTier {
  range: string;
  count: number;
  rate: number;
  volumeCost: number;
  baseFee: number;
  total: number;
  isSelected: boolean;
  tierName: string;
}

// Summary Tab Props
export interface SummaryTabProps {
  // Plan and basic info
  plan: string;
  stores: number;
  transactions: number;
  marketing: number;
  monthlyFees: number;
  setupFees: number;
  feeBreakdown: FeeBreakdown;
  
  // Pricing configuration (dynamic from Firestore)
  planDetails: PlanDetails;
  whatsappRates: WhatsAppRates;
  addons: AddonPricing;
  marketingEmailConfig: MarketingEmailConfig;
  setupFeesConfig: SetupFeesPricing;

  // Connection tier selection
  selectedConnectionTierIndex: number | null;
  setSelectedConnectionTierIndex: (index: number | null) => void;

  // Submit handling
  isSubmitting: boolean;
  submitError: string;
  submitData: () => void;
}

export interface BasicFeesSectionProps {
  plan: string;
  stores: number;
  feeBreakdown: FeeBreakdown;
  marketing: number;
  pushNotifications: boolean;
  // Pricing configuration
  planDetails: PlanDetails;
  marketingEmailConfig: MarketingEmailConfig;
}

export interface TransactionBreakdownProps {
  stores: number;
  transactions: number;
}

export interface MarketingEmailConfig {
  baseFee: number;
  pushNotificationRate: number;
  tiers: Array<{
    threshold: number;
    rate: number;
    volumeCost: number;
    totalCost: number;
    hasBaseFee: boolean;
  }>;
}

export interface SetupFeeBreakdownProps {
  feeBreakdown: FeeBreakdown;
  appType: string;
  dataIngestion: boolean;
  setupFeesConfig: SetupFeesPricing;
}

export interface TotalsSectionProps {
  monthlyFees: number;
  setupFees: number;
  stores: number;
  feeBreakdown: FeeBreakdown;
}

export interface SubmitSectionProps {
  isSubmitting: boolean;
  submitError: string;
  submitData: () => void;
}

