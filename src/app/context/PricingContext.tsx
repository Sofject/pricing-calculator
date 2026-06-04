"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  fetchPricingConfig,
  PricingConfig,
  PricingMetadata,
} from "../utils/fetchPricing";

/*
 * ============================================================================
 * DEFAULT VALUES - COMMENTED OUT
 * ============================================================================
 * All default/fallback values have been commented out.
 * The application now relies solely on Firestore data.
 * If Firestore fails to load, the app will show an error state.
 * ============================================================================
 */

// Context interface - pricingConfig can be null when not loaded
interface PricingContextValue {
  pricingConfig: PricingConfig | null;
  metadata: PricingMetadata | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

// Create context
const PricingContext = createContext<PricingContextValue | undefined>(
  undefined
);

// Provider props
interface PricingProviderProps {
  children: React.ReactNode;
}

// Provider component
export function PricingProvider({ children }: PricingProviderProps) {
  // Start with null - no defaults
  const [pricingConfig, setPricingConfig] = useState<PricingConfig | null>(
    null
  );
  const [metadata, setMetadata] = useState<PricingMetadata | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { config, metadata: fetchedMetadata } = await fetchPricingConfig();

      // Validate that all required fields are present from Firestore
      const requiredFields: (keyof PricingConfig)[] = [
        "plans",
        "connection_fees",
        "transaction_fees",
        "marketing_email_fees",
        "sms_rates",
        "whatsapp_rates",
        "addons",
        "setup_fees",
        "country_dial_codes",
      ];

      const missingFields = requiredFields.filter((field) => !config[field]);

      if (missingFields.length > 0) {
        throw new Error(
          `Missing required pricing data from Firestore: ${missingFields.join(
            ", "
          )}`
        );
      }

      // Type assertion since we validated all fields are present
      setPricingConfig(config as PricingConfig);
      setMetadata(fetchedMetadata);

      console.log("Pricing configuration loaded from Firestore:", config);
    } catch (err) {
      console.error("Error loading pricing configuration:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load pricing configuration"
      );
      // No fallback - pricingConfig remains null
      setPricingConfig(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const value: PricingContextValue = {
    pricingConfig,
    metadata,
    isLoading,
    error,
    refetch: fetchData,
  };

  return (
    <PricingContext.Provider value={value}>{children}</PricingContext.Provider>
  );
}

// Custom hook to use pricing context
export function usePricing(): PricingContextValue {
  const context = useContext(PricingContext);
  if (context === undefined) {
    throw new Error("usePricing must be used within a PricingProvider");
  }
  return context;
}

// Export types for use elsewhere
export type { PricingConfig, PricingMetadata };
