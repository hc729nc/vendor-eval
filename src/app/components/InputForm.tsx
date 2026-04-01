"use client";

import { useState } from "react";
import { EvaluationInput } from "@/lib/types";

interface InputFormProps {
  onSubmit: (data: EvaluationInput) => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [companyName, setCompanyName] = useState("");
  const [businessType, setBusinessType] = useState<
    "B2C" | "B2B" | "Both" | ""
  >("");
  const [primaryUrl, setPrimaryUrl] = useState("");
  const [additionalUrls, setAdditionalUrls] = useState<string[]>([""]);
  const [additionalContext, setAdditionalContext] = useState("");

  const addUrlField = () => {
    if (additionalUrls.length < 5) {
      setAdditionalUrls([...additionalUrls, ""]);
    }
  };

  const removeUrlField = (index: number) => {
    setAdditionalUrls(additionalUrls.filter((_, i) => i !== index));
  };

  const updateUrl = (index: number, value: string) => {
    const updated = [...additionalUrls];
    updated[index] = value;
    setAdditionalUrls(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !businessType || !primaryUrl) return;
    onSubmit({
      company_name: companyName,
      business_type: businessType as "B2C" | "B2B" | "Both",
      primary_url: primaryUrl,
      additional_urls: additionalUrls.filter((u) => u.trim() !== ""),
      additional_context: additionalContext,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g. Column Tax"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Business Type <span className="text-red-500">*</span>
        </label>
        <select
          required
          value={businessType}
          onChange={(e) =>
            setBusinessType(e.target.value as "B2C" | "B2B" | "Both")
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select business type...</option>
          <option value="B2C">B2C</option>
          <option value="B2B">B2B</option>
          <option value="Both">Both</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Primary URL <span className="text-red-500">*</span>
        </label>
        <input
          type="url"
          required
          value={primaryUrl}
          onChange={(e) => setPrimaryUrl(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="https://www.example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Additional URLs{" "}
          <span className="text-gray-400">(optional, up to 5)</span>
        </label>
        <div className="space-y-2">
          {additionalUrls.map((url, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="url"
                value={url}
                onChange={(e) => updateUrl(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. Crunchbase, TechCrunch, LinkedIn, pitch deck link"
              />
              {additionalUrls.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeUrlField(index)}
                  className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
        {additionalUrls.length < 5 && (
          <button
            type="button"
            onClick={addUrlField}
            className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            + Add another URL
          </button>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Additional Context{" "}
          <span className="text-gray-400">(optional)</span>
        </label>
        <p className="text-xs text-gray-500 mb-1">
          Paste meeting notes, demo call notes, email threads, pitch deck
          content, or personal observations
        </p>
        <textarea
          value={additionalContext}
          onChange={(e) => setAdditionalContext(e.target.value)}
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Paste any additional context here..."
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !companyName || !businessType || !primaryUrl}
        className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Researching &amp; Evaluating...
          </span>
        ) : (
          "Evaluate"
        )}
      </button>
    </form>
  );
}
