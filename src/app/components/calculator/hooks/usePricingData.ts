import { useMemo } from "react";
import { usePricing, PricingConfig } from "../../../context/PricingContext";
import { PlanDetails, WhatsAppRates } from "../types";

/**
 * Interface for the transformed pricing data that matches the existing code structure
 */
export interface TransformedPricingData {
  // Plan details
  planDetails: PlanDetails;

  // SMS rates
  smsRates: Record<string, number>;

  // Country dial codes
  countryDialCodes: Record<string, string>;

  // Connection fee tiers
  connectionFeeTiers: Array<{ min: number; max: number; price: number }>;

  // Transaction fee tiers
  transactionFeeTiers: Array<{ min: number; max: number; rate: number }>;

  // Marketing email configuration
  marketingEmailConfig: {
    baseFee: number;
    pushNotificationRate: number;
    tiers: Array<{
      threshold: number;
      rate: number;
      volumeCost: number;
      totalCost: number;
      hasBaseFee: boolean;
    }>;
  };

  // Setup fees
  setupFees: {
    onboarding: { months: number; rate: number };
    app: { premium: number; standard: number; pwa: number };
    dataIngestion: { percentage: number };
  };

  // Loading and error states
  isLoading: boolean;
  error: string | null;
}

/**
 * Custom hook that transforms the pricing configuration into the format
 * used by existing calculator components
 */
export function usePricingData(): TransformedPricingData {
  const { pricingConfig, isLoading, error } = usePricing();

  return useMemo(() => {
    // If pricing config is not loaded yet, return empty data with loading state
    if (!pricingConfig) {
      return {
        isLoading,
        error,
      };
    }

    // Transform plan details
    const planDetails: PlanDetails = {};
    Object.entries(pricingConfig.plans).forEach(([key, plan]) => {
      planDetails[key] = {
        base: plan.base,
        name: plan.name,
        description: plan.description,
        fullDescription: plan.fullDescription,
      };
    });

    // Transform setup fees
    const setupFees = {
      onboarding: {
        months: pricingConfig.setup_fees.onboarding.months,
        rate: pricingConfig.setup_fees.onboarding.rate,
      },
      app: {
        premium: pricingConfig.setup_fees.app.premium,
        standard: pricingConfig.setup_fees.app.standard,
        pwa: pricingConfig.setup_fees.app.pwa,
      },
      dataIngestion: {
        percentage: pricingConfig.setup_fees.data_ingestion.percentage,
      },
    };

    // Marketing email config
    const marketingEmailConfig = {
      baseFee: pricingConfig.marketing_email_fees.base_fee,
      pushNotificationRate: pricingConfig.marketing_email_fees.push_notification_rate,
      tiers: pricingConfig.marketing_email_fees.tiers,
    };

    return {
      planDetails,
      smsRates: pricingConfig.sms_rates,
      countryDialCodes: pricingConfig.country_dial_codes,
      connectionFeeTiers: pricingConfig.connection_fees.tiers,
      transactionFeeTiers: pricingConfig.transaction_fees.tiers,
      marketingEmailConfig,
      setupFees,
      isLoading,
      error,
    };
  }, [pricingConfig, isLoading, error]);
}

