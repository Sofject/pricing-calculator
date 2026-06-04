import React from "react";
import { SummaryTabProps } from "./types";
import {
  BasicFeesSection,
  TransactionBreakdown,
  SetupFeeBreakdown,
  TotalsSection,
  SubmitSection,
  AboutQuoteSection,
} from "./components";

export const SummaryTab: React.FC<SummaryTabProps> = ({
  // Plan and basic info
  plan,
  stores,
  transactions,
  marketing,
  monthlyFees,
  setupFees,
  feeBreakdown,
  
  // Pricing configuration
  planDetails,
  marketingEmailConfig,
  setupFeesConfig,

  appType,
  dataIngestion,
  pushNotifications,

  // Submit handling
  isSubmitting,
  submitError,
  submitData,
}) => {
  return (
    <div className="p-6">
      <div className="space-y-6">
        {/* Plan Header with Price */}
        <div>
          <div
            style={{ backgroundColor: "#9F62A6" }}
            className="rounded-t-lg p-6 text-white"
          >
            <h3 className="text-xl font-bold mb-1">{planDetails[plan].name}</h3>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-sm opacity-90">Your estimated price</span>
              <div>
                <span className="text-3xl font-bold">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }).format(monthlyFees)}
                </span>
                <span className="text-sm opacity-90">/month</span>
              </div>
            </div>
          </div>

          <div className="border border-t-0 rounded-b-lg bg-white p-6">
            <p className="text-sm text-gray-600 mb-6">
              {planDetails[plan].fullDescription}
            </p>

            <div className="space-y-4">
              {/* Basic Fees Section */}
              <BasicFeesSection
                plan={plan}
                stores={stores}
                feeBreakdown={feeBreakdown}
                marketing={marketing}
                pushNotifications={pushNotifications}
                planDetails={planDetails}
                marketingEmailConfig={marketingEmailConfig}
              />

              {/* Transaction Processing Tier Breakdown */}
              <TransactionBreakdown stores={stores} transactions={transactions} />

              {/* Setup Fee Breakdown */}
              <SetupFeeBreakdown
                feeBreakdown={feeBreakdown}
                appType={appType}
                dataIngestion={dataIngestion}
                setupFeesConfig={setupFeesConfig}
              />

              {/* Totals Section */}
              <TotalsSection
                monthlyFees={monthlyFees}
                setupFees={setupFees}
                stores={stores}
                feeBreakdown={feeBreakdown}
              />
            </div>
          </div>
        </div>

        {/* Submit Section */}
        <SubmitSection
          isSubmitting={isSubmitting}
          submitError={submitError}
          submitData={submitData}
        />

        {/* About Quote Section */}
        <AboutQuoteSection />
      </div>
    </div>
  );
};

