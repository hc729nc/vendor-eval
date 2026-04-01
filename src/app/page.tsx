"use client";

import { useState, useEffect, useCallback } from "react";
import InputForm from "./components/InputForm";
import ReviewView from "./components/ReviewView";
import ComparisonTable from "./components/ComparisonTable";
import { EvaluationInput, Vendor, VendorCriteria } from "@/lib/types";

type AppState =
  | { step: "form" }
  | {
      step: "review";
      input: EvaluationInput;
      criteria: VendorCriteria;
    };

export default function Home() {
  const [appState, setAppState] = useState<AppState>({ step: "form" });
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadVendors = useCallback(async () => {
    try {
      const res = await fetch("/api/vendors");
      const data = await res.json();
      if (data.vendors) {
        setVendors(data.vendors);
      }
    } catch {
      // Silently fail on initial load — table will just be empty
    }
  }, []);

  useEffect(() => {
    loadVendors();
  }, [loadVendors]);

  const handleEvaluate = async (input: EvaluationInput) => {
    setIsEvaluating(true);
    setError(null);

    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Evaluation failed");
      }

      setAppState({ step: "review", input, criteria: data.criteria });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleSave = async (criteria: VendorCriteria) => {
    if (appState.step !== "review") return;

    setIsSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/vendors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_name: appState.input.company_name,
          business_type: appState.input.business_type,
          primary_url: appState.input.primary_url,
          criteria,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Save failed");
      }

      await loadVendors();
      setAppState({ step: "form" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/vendors?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        await loadVendors();
      }
    } catch {
      // silently fail
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">
            AI Tax Startup — Vendor Evaluation
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Research, evaluate, and compare AI tax startups across 12 key
            criteria
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-700">{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-1 text-xs text-red-500 hover:text-red-700 underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {appState.step === "form" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Evaluate a New Vendor
            </h2>
            <InputForm onSubmit={handleEvaluate} isLoading={isEvaluating} />
          </div>
        )}

        {appState.step === "review" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <ReviewView
              companyName={appState.input.company_name}
              businessType={appState.input.business_type}
              primaryUrl={appState.input.primary_url}
              criteria={appState.criteria}
              onSave={handleSave}
              onBack={() => setAppState({ step: "form" })}
              isSaving={isSaving}
            />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <ComparisonTable vendors={vendors} onDelete={handleDelete} />
        </div>
      </main>
    </div>
  );
}
