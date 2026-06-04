import React from "react";
import { SuccessScreenProps } from "./types";
import { formatCurrency } from "../utils";
import {
  getConnectionFeeBreakdown,
  getTransactionFeeBreakdown,
  getMarketingEmailBreakdown,
} from "../utils";

export const SuccessScreen: React.FC<SuccessScreenProps> = ({
  plan,
  stores,
  transactions,
  marketing,
  monthlyFees,
  setupFees,
  feeBreakdown,
  appType,
  dataIngestion,
  pushNotifications,
  discountUnlocked,
  discountsApplied,
  selectedConnectionTierIndex,
  jsPdfLoaded,
  isPdfGenerating,
  onGeneratePDF,
  // Pricing configuration
  planDetails,
  setupFeesConfig,
  marketingEmailConfig,
  onReset,
}) => {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="rounded-lg overflow-hidden shadow-md">
        <div className="bg-gradient-to-r from-[#640C6F] to-[#640C6F] p-6 text-white text-center">
          <div className="flex justify-center mb-4">
            <img
              src="/logo.png"
              alt="Spoonity Logo"
              className="h-16 w-48 object-contain"
            />
          </div>
          <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
          <p className="text-lg mb-1">
            Your pricing information has been submitted successfully.
          </p>
          <p className="text-green-100">
            A Spoonity representative will be in touch with you shortly.
          </p>
        </div>

        <div className="bg-white p-6">
          <div className="bg-gray-50 rounded-lg p-5 mb-6 border border-gray-200">
            <h3 className="font-medium text-gray-900 mb-3">
              Your Pricing Summary
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-2 text-gray-500">
                  <p>Base License Fee</p>
                  <p>Connection Fees ({stores} stores)</p>
                  <p>Transaction Processing</p>
                  {plan !== "loyalty" && <p>Marketing Emails</p>}
                  {plan !== "loyalty" && pushNotifications && (
                    <p>Push Notifications</p>
                  )}
                </div>
                <div className="space-y-2 text-right font-medium">
                  <p>{formatCurrency(planDetails[plan].base)}</p>
                  <p>{formatCurrency(feeBreakdown.connection)}</p>
                  <p>{formatCurrency(feeBreakdown.transaction)}</p>
                  {plan !== "loyalty" && (
                    <p>
                      {(() => {
                        const selectedTier = getMarketingEmailBreakdown(
                          marketing,
                          marketingEmailConfig.tiers,
                          marketingEmailConfig.baseFee
                        ).find((t) => t.isSelected);
                        const display = selectedTier
                          ? selectedTier.baseFee > 0
                            ? selectedTier.total - marketingEmailConfig.baseFee
                            : selectedTier.total
                          : feeBreakdown.marketing;
                        return formatCurrency(display);
                      })()}
                    </p>
                  )}
                  {plan !== "loyalty" && pushNotifications && (
                    <p>{formatCurrency(marketing * marketingEmailConfig.pushNotificationRate)}</p>
                  )}
                </div>
              </div>

              {/* Connection Fee Tier Breakdown */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium mb-2 text-sm">
                  Connection Fee Breakdown
                </h4>
                <div className="space-y-1 text-xs">
                  {getConnectionFeeBreakdown(
                    stores,
                    selectedConnectionTierIndex
                  ).map((tier: any, index: number) => (
                    <div
                      key={index}
                      className={`flex justify-between p-2 rounded ${
                        tier.isSelected
                          ? "bg-purple-100 border border-purple-300"
                          : "bg-gray-50"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span
                          className={`text-sm font-medium ${
                            tier.isSelected
                              ? "text-purple-800"
                              : "text-gray-600"
                          }`}
                        >
                          {tier.tierName}: {tier.range}
                        </span>
                        <span className="text-xs text-gray-500">
                          {tier.isSelected
                            ? `${tier.count.toLocaleString()} stores (your volume)`
                            : `Up to ${tier.count.toLocaleString()} stores`}
                        </span>
                      </div>
                      <div className="text-right">
                        <span
                          className={`font-medium ${
                            tier.isSelected
                              ? "text-purple-800"
                              : "text-gray-600"
                          }`}
                        >
                          ${tier.price.toFixed(2)}/store
                        </span>
                        {tier.isSelected && (
                          <div className="text-xs text-purple-600">
                            Selected
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transaction Processing Tier Breakdown */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium mb-2 text-sm">
                  Transaction Processing Breakdown
                </h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-600">
                      Total Volume:{" "}
                      {Math.round(
                        0.25 * (stores * transactions)
                      ).toLocaleString()}{" "}
                      transactions
                    </span>
                  </div>
                  {getTransactionFeeBreakdown(
                    0.25 * (stores * transactions)
                  ).map((tier, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">
                        {tier.volume.toLocaleString()} transactions ($
                        {tier.rate.toFixed(1)}/transaction):
                      </span>
                      <span className="font-medium">
                        {formatCurrency(tier.total)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Marketing Email Tier Breakdown */}
              {plan !== "loyalty" && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium mb-2 text-sm">
                    Marketing Email Breakdown
                  </h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">
                        Total Emails: {marketing.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Setup Fee Breakdown */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium mb-2 text-sm">
                  Setup Fee Breakdown
                </h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      Onboarding (3 months of monthly fees):
                    </span>
                    <span className="font-medium">
                      {formatCurrency(feeBreakdown.setup.onboarding)}
                    </span>
                  </div>
                  {appType === "premium" && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Premium App Setup:
                      </span>
                      <span className="font-medium">
                        {formatCurrency(setupFeesConfig.app.premium)}
                      </span>
                      {discountUnlocked && (
                        <div className="flex gap-2 pt-2">
                          <button
                            type="button"
                            className={`px-3 py-2 rounded-md text-sm font-medium text-white ${"bg-blue-600 hover:bg-blue-700"}`}
                          >
                            Apply Discounts
                          </button>
                          <button
                            type="button"
                            className={`px-3 py-2 rounded-md text-sm font-medium ${
                              discountsApplied
                                ? "bg-red-600 text-white hover:bg-red-700"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            Clear Discounts
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                  {appType === "standard" && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Standard App Setup:
                      </span>
                      <span className="font-medium">
                        {formatCurrency(setupFeesConfig.app.standard)}
                      </span>
                    </div>
                  )}
                  {appType === "pwa" && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">PWA Setup:</span>
                      <span className="font-medium">
                        {formatCurrency(setupFeesConfig.app.pwa)}
                      </span>
                    </div>
                  )}
                  {dataIngestion && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Data Ingestion Setup:
                      </span>
                      <span className="font-medium">
                        {formatCurrency(feeBreakdown.setup.dataIngestion)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t pt-2 mt-2 flex justify-between text-sm">
                <span className="text-gray-600">
                  Subtotal (before discounts):
                </span>
                <span className="font-medium">
                  {formatCurrency(
                    (monthlyFees || 0) + (feeBreakdown.discount || 0)
                  )}
                </span>
              </div>
              {(feeBreakdown.discount || 0) > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Discounts Applied:</span>
                  <span className="font-medium text-green-700">
                    - {formatCurrency(feeBreakdown.discount)}
                  </span>
                </div>
              )}
              <div className="border-t pt-2 mt-2 flex justify-between font-medium">
                <span>Monthly Recurring Fees:</span>
                <span className="spoonity-primary-text">
                  {formatCurrency(monthlyFees)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Setup Fees:</span>
                <span className="font-medium">
                  {formatCurrency(setupFees)}
                </span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between font-medium">
                <span>First Year Total:</span>
                <span className="spoonity-primary-text">
                  {formatCurrency(monthlyFees * 12 + setupFees)}
                </span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGeneratePDF}
                disabled={!jsPdfLoaded || isPdfGenerating}
                className={`spoonity-cta text-white px-4 py-2.5 rounded-md font-medium transition-colors duration-200 flex items-center justify-center ${
                  !jsPdfLoaded || isPdfGenerating
                    ? "opacity-70 cursor-not-allowed"
                    : ""
                }`}
              >
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={onReset}
              className="text-gray-500 hover:spoonity-primary-text text-sm underline"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

