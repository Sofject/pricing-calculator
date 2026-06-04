export type WhatsAppRates = {
  [key: string]: {
    marketTicket: number;
    utility: number;
    marketing: number;
    otp: number;
  };
};

export interface PlanDetail {
  base: number;
  name: string;
  description: string;
  fullDescription: string;
}

export type PlanDetails = Record<string, PlanDetail>;

export interface FeeBreakdown {
  total: number;
  subtotal: number;
  connection: number;
  baseLicense: number;
  transaction: number;
  marketing: number;
  giftCard: number;
  sms: number;
  whatsapp: {
    base: number;
    perStore: number;
    messages: number;
    total: number;
  };
  server: number;
  sla: number;
  cms: number;
  app: number;
  support: number;
  discount: number;
  itemDiscounts: number;
  subtotalDiscountAmount: number;
  net: {
    baseLicense: number;
    connection: number;
    transaction: number;
    marketing: number;
    giftCard: number;
    sms: number;
    whatsapp: number;
    server: number;
    sla: number;
    cms: number;
    app: number;
    support: number;
  };
  corporate: number;
  franchisee: number;
  franchiseePerStore: number;
  setup: {
    total: number;
    onboarding: number;
    appSetup: number;
    dataIngestion: number;
  };
}

// Addon pricing configuration
export interface AddonPricing {
  giftCard: { baseFee: number; perStoreFee: number };
  server: { baseFee: number; autoApplyAboveStores: number };
  sla: { baseFee: number };
  cms: { baseFee: number };
  support: { baseFee: number; percentage: number };
  dataIngestion: { percentage: number };
  app: { premium: number; standard: number; pwa: number };
}

// Setup fees configuration
export interface SetupFeesPricing {
  onboarding: { months: number; rate: number };
  app: { premium: number; standard: number; pwa: number };
  dataIngestion: { percentage: number };
}

// Alias for SetupFeesPricing (for consistency with other naming)
export type SetupFeesConfig = SetupFeesPricing;

// WhatsApp store fee tier
export interface WhatsappStoreFeeTier {
  max: number;
  base: number;
  rate: number;
  prevCount?: number;
}

// WhatsApp store fee configuration
export interface WhatsappStoreFeeConfig {
  baseFee: number;
  tiers: WhatsappStoreFeeTier[];
}
