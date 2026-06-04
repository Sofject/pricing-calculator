import React from "react";
import { formatCurrency } from "./utils";
import { FeeBreakdown } from "./types";

interface CalculatorFooterProps {
  monthlyFees: number;
  setupFees: number;
  feeBreakdown: FeeBreakdown;
  discountsApplied: boolean;
  onViewBreakdown: () => void;
}

export const CalculatorFooter: React.FC<CalculatorFooterProps> = ({
  setupFees,
  onViewBreakdown,
}) => {
  return (
    <div className="p-4 border-t bg-gray-50 flex justify-between items-center">
      <div className="text-gray-500 text-sm sm:flex items-center hidden">
        <button
          onClick={onViewBreakdown}
          className="spoonity-primary-text hover:underline font-medium flex items-center"
        >
          View Full Breakdown
        </button>
      </div>
      <div className="flex items-baseline text-right ml-auto">
        <div className="flex flex-col mr-6 sm:flex-row sm:items-baseline sm:space-x-2">
          <span className="text-sm text-gray-500">Setup:</span>
          <span className="font-medium text-sm">
            {formatCurrency(setupFees)}
          </span>
        </div>
      </div>
    </div>
  );
};

