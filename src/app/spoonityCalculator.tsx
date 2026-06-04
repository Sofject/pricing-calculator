"use client";

import React from "react";

// Components
import { CalculatorInputTab } from "./components/calculator/CalculatorInputTab";
import { CalculatorHeader } from "./components/calculator/CalculatorHeader";
import { CalculatorFooter } from "./components/calculator/CalculatorFooter";

// Types
import { FeeBreakdown } from "./components/calculator/types";

// Utilities
import {
  calculateConnectionFees,
  getMarketingEmailBreakdown,
  calculateWhatsappStoreFeeTiers,
  formatCurrency,
} from "./components/calculator/utils";

// Hooks
import { useJsPdf } from "./components/calculator/hooks/useJsPdf";
import { usePricingData } from "./components/calculator/hooks/usePricingData";

// Constants
import {
  TOKEN_EXPIRY,
  TOKEN_CHECK_INTERVAL,
} from "./components/calculator/constants";

// Initial fee breakdown state
const initialFeeBreakdown: FeeBreakdown = {
  total: 0,
  subtotal: 0,
  connection: 0,
  baseLicense: 0,
  transaction: 0,
  marketing: 0,
  giftCard: 0,
  sms: 0,
  whatsapp: {
    base: 0,
    perStore: 0,
    messages: 0,
    total: 0,
  },
  server: 0,
  sla: 0,
  cms: 0,
  app: 0,
  support: 0,
  discount: 0,
  itemDiscounts: 0,
  subtotalDiscountAmount: 0,
  net: {
    baseLicense: 0,
    connection: 0,
    transaction: 0,
    marketing: 0,
    giftCard: 0,
    sms: 0,
    whatsapp: 0,
    server: 0,
    sla: 0,
    cms: 0,
    app: 0,
    support: 0,
  },
  corporate: 0,
  franchisee: 0,
  franchiseePerStore: 0,
  setup: {
    total: 0,
    onboarding: 0,
    appSetup: 0,
    dataIngestion: 0,
  },
};

export default function SpoonityCalculator() {
  // Get pricing data from context (loaded from Firestore)
  const {
    planDetails,
    countryDialCodes,
    marketingEmailConfig,
    isLoading: pricingLoading,
  } = usePricingData();

  // State for user data
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [role, setRole] = React.useState("");
  const [country, setCountry] = React.useState("USA");
  const [otherCountry, setOtherCountry] = React.useState("");
  const [businessType, setBusinessType] = React.useState("corporate");

  // Token related state
  const [token, setToken] = React.useState("");

  // State for inputs
  const [plan, setPlan] = React.useState("loyalty");
  const [stores, setStores] = React.useState(10);
  const [transactions, setTransactions] = React.useState(1000);
  const [marketing, setMarketing] = React.useState(10000);
  const [giftCard, setGiftCard] = React.useState(false);
  const [pushNotifications, setPushNotifications] = React.useState(false);
  const [smsEnabled, setSmsEnabled] = React.useState(true);
  const [smsMessages, setSmsMessages] = React.useState("");
  const [smsCountry, setSmsCountry] = React.useState("USA");
  const [independentServer, setIndependentServer] = React.useState(false);
  const [premiumSupport, setPremiumSupport] = React.useState(false);
  const [premiumSLA, setPremiumSLA] = React.useState(false);
  const [cms, setCms] = React.useState(false);
  const [appType, setAppType] = React.useState("none");
  const [dataIngestion, setDataIngestion] = React.useState(false);

  // Discount state
  const [discountUnlocked, setDiscountUnlocked] = React.useState(false);
  const [subtotalDiscount, setSubtotalDiscount] = React.useState<{
    type: "percentage" | "fixed";
    value: number;
  }>({ type: "fixed", value: 0 });
  const [itemDiscounts, setItemDiscounts] = React.useState<
    Record<string, { type: "percentage" | "fixed"; value: number }>
  >({});
  const [discountsApplied, setDiscountsApplied] = React.useState(false);

  // WhatsApp specific state
  const [whatsappEnabled, setWhatsappEnabled] = React.useState(false);
  const [whatsappUtility, setWhatsappUtility] = React.useState(0);
  const [whatsappMarketing, setWhatsappMarketing] = React.useState(0);
  const [whatsappOtp, setWhatsappOtp] = React.useState(0);

  // State for calculated values
  const [monthlyFees, setMonthlyFees] = React.useState(0);
  const [setupFees, setSetupFees] = React.useState(0);
  const [perStore, setPerStore] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState("inputs");
  const [feeBreakdown, setFeeBreakdown] = React.useState<FeeBreakdown>(initialFeeBreakdown);

  // Token validation function
  const validateToken = async (inputToken: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/validate-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: inputToken }),
      });
      const data = await response.json();
      return data.valid === true;
    } catch (error) {
      console.error("Error validating token:", error);
      return false;
    }
  };

  // Reset all states function
  const resetAllStates = () => {
    localStorage.clear();
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setRole("");
    setCountry("USA");
    setOtherCountry("");
    setBusinessType("corporate");
    setToken("");
    setPlan("loyalty");
    setStores(10);
    setTransactions(1000);
    setMarketing(10000);
    setGiftCard(false);
    setPushNotifications(false);
    setSmsEnabled(true);
    setSmsMessages("");
    setSmsCountry("USA");
    setIndependentServer(false);
    setPremiumSupport(false);
    setPremiumSLA(false);
    setCms(false);
    setAppType("none");
    setDataIngestion(false);
    setWhatsappEnabled(false);
    setWhatsappMarketing(0);
    setWhatsappOtp(0);
    setDiscountUnlocked(false);
    setSubtotalDiscount({ type: "percentage", value: 0 });
    setItemDiscounts({});
    setMonthlyFees(0);
    setSetupFees(0);
    setPerStore(0);
    setActiveTab("inputs");
    setFeeBreakdown(initialFeeBreakdown);
  };

  // Check token expiry
  const checkTokenExpiry = () => {
    const expiryTime = localStorage.getItem("spoonity_token_expiry");
    if (expiryTime && parseInt(expiryTime) < Date.now()) {
      localStorage.removeItem("spoonity_token");
      localStorage.removeItem("spoonity_token_expiry");
      localStorage.removeItem("spoonity_user_data");
      resetAllStates();
    }
  };

  // Check for existing token on component mount
  React.useEffect(() => {
    const storedToken = localStorage.getItem("spoonity_token");
    const expiryTime = localStorage.getItem("spoonity_token_expiry");
    const userData = localStorage.getItem("spoonity_user_data");

    if (
      storedToken &&
      expiryTime &&
      parseInt(expiryTime) > Date.now() &&
      userData
    ) {
      const parsedUserData = JSON.parse(userData);
      setFirstName(parsedUserData.firstName);
      setLastName(parsedUserData.lastName);
      setEmail(parsedUserData.email);
      setPhone(parsedUserData.phone);
      setCompany(parsedUserData.company);
      setRole(parsedUserData.role);
      setCountry(
        parsedUserData.country === "Other" ? "Other" : parsedUserData.country,
      );
      setOtherCountry(
        parsedUserData.country === "Other" ? parsedUserData.country : "",
      );
      setBusinessType(parsedUserData.businessType);
    }

    const intervalId = setInterval(checkTokenExpiry, TOKEN_CHECK_INTERVAL);
    return () => clearInterval(intervalId);
  }, []);

  // Pre-populate Access Token from URL if present
  React.useEffect(() => {
    if (typeof window !== "undefined" && !token) {
      const params = new URLSearchParams(window.location.search);
      const urlToken = params.get("access_token");
      if (urlToken) {
        setToken(urlToken);
      }
    }
  }, []);

  // Calculate default SMS message count
  React.useEffect(() => {
    const defaultSmsCount = Math.round(stores * transactions * 0.1);
    if (smsEnabled) {
      setSmsMessages(defaultSmsCount.toString());
    }
  }, [stores, transactions, smsEnabled]);

  // Calculate default WhatsApp message counts
  React.useEffect(() => {
    if (whatsappEnabled) {
      const defaultCount = Math.round(stores * transactions * 0.1);
      setWhatsappUtility(defaultCount);
      setWhatsappOtp(defaultCount);
      setWhatsappMarketing(10000);
    }
  }, [stores, transactions, whatsappEnabled]);

  // Ensure independent server for stores above threshold
  React.useEffect(() => {
    if (stores > addons.server.autoApplyAboveStores) {
      setIndependentServer(true);
    }
  }, [stores, addons.server.autoApplyAboveStores]);

  // Update phone number when country changes
  React.useEffect(() => {
    const currentPhone = phone ?? "";

    if (country !== "Other") {
      const dialCode = countryDialCodes[country];
      if (dialCode && !currentPhone.startsWith(dialCode)) {
        setPhone(dialCode);
      }
      if (!whatsappAvailableCountries.includes(country)) {
        setWhatsappEnabled(false);
      }
    } else {
      if (!currentPhone.startsWith("+")) {
        setPhone("+");
      }
      setWhatsappEnabled(false);
    }
  }, [country, phone, countryDialCodes, whatsappAvailableCountries]);

  // Show a full-page loader while pricing data is being fetched
  if (pricingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-700 border-t-white rounded-full animate-spin" />
          <p className="text-sm font-medium text-white">
            Loading pricing data, please wait...
          </p>
        </div>
      </div>
    );
  }

  // Tab change handler
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  // Sign out handler
  const handleSignOut = () => {
    resetAllStates();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="border rounded-lg shadow-sm overflow-hidden">
        <CalculatorHeader
          firstName={firstName}
          lastName={lastName}
          onSignOut={handleSignOut}
        />

        {/* Inputs Tab */}
        {activeTab === "inputs" && (
          <CalculatorInputTab
            plan={plan}
            setPlan={setPlan}
            stores={stores}
            setStores={setStores}
            transactions={transactions}
            setTransactions={setTransactions}
            marketing={marketing}
            setMarketing={setMarketing}
            handleTabChange={handleTabChange}
            // Pricing configuration from Firestore
            planDetails={planDetails}
            serverAutoApplyAboveStores={addons.server.autoApplyAboveStores}
            marketingEmailTiers={marketingEmailConfig.tiers}
          />
        )}

        <CalculatorFooter
          monthlyFees={monthlyFees}
          setupFees={setupFees}
          feeBreakdown={feeBreakdown}
          discountsApplied={discountsApplied}
          onViewBreakdown={() => handleTabChange("summary")}
        />
      </div>
    </div>
  );
}
