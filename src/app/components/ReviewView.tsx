"use client";

import { useState } from "react";
import { VendorCriteria, CriteriaKey, CRITERIA_KEYS } from "@/lib/types";
import { CRITERIA_DEFINITIONS } from "@/lib/criteria";

interface ReviewViewProps {
  companyName: string;
  businessType: "B2C" | "B2B" | "Both";
  primaryUrl: string;
  criteria: VendorCriteria;
  onSave: (criteria: VendorCriteria) => void;
  onBack: () => void;
  isSaving: boolean;
}

export default function ReviewView({
  companyName,
  businessType,
  primaryUrl,
  criteria,
  onSave,
  onBack,
  isSaving,
}: ReviewViewProps) {
  const [editedCriteria, setEditedCriteria] =
    useState<VendorCriteria>(criteria);

  const updateNarrative = (key: CriteriaKey, narrative: string) => {
    setEditedCriteria((prev) => ({
      ...prev,
      [key]: { ...prev[key], narrative },
    }));
  };

  const updateSummary = (key: CriteriaKey, summary: string) => {
    setEditedCriteria((prev) => ({
      ...prev,
      [key]: { ...prev[key], summary },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{companyName}</h2>
          <div className="flex gap-3 mt-1 text-sm text-gray-500">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {businessType}
            </span>
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {primaryUrl}
            </a>
          </div>
        </div>
        <button
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          &larr; Back to form
        </button>
      </div>

      <p className="text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-md px-4 py-3">
        Review and edit the evaluation below. All narratives are editable.
        When you&apos;re satisfied, click &quot;Save to Comparison Table&quot;
        at the bottom.
      </p>

      <div className="space-y-6">
        {CRITERIA_DEFINITIONS.map((def) => {
          const key = def.key;
          const hasSummary = CRITERIA_KEYS.indexOf(key) < 6;
          return (
            <div
              key={key}
              className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {def.number}. {def.label}
              </h3>
              <p className="text-xs text-gray-400 mb-3">
                {def.subQuestions.join(" | ")}
              </p>

              <label className="block text-sm font-medium text-gray-700 mb-1">
                Narrative
              </label>
              <textarea
                value={editedCriteria[key].narrative}
                onChange={(e) => updateNarrative(key, e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />

              {hasSummary && (
                <>
                  <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
                    Summary{" "}
                    <span className="text-gray-400 font-normal">
                      (1 sentence — shown in comparison table)
                    </span>
                  </label>
                  <input
                    type="text"
                    value={editedCriteria[key].summary || ""}
                    onChange={(e) => updateSummary(key, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={() => onSave(editedCriteria)}
          disabled={isSaving}
          className="flex-1 py-3 px-4 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isSaving ? "Saving..." : "Save to Comparison Table"}
        </button>
      </div>
    </div>
  );
}
