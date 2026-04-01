"use client";

import { Vendor, CRITERIA_KEYS } from "@/lib/types";
import { CRITERIA_DEFINITIONS } from "@/lib/criteria";
import * as XLSX from "xlsx";

interface ExportButtonProps {
  vendors: Vendor[];
}

export default function ExportButton({ vendors }: ExportButtonProps) {
  const exportToExcel = () => {
    const rows = vendors.map((v) => {
      const row: Record<string, string> = {
        "Company Name": v.company_name,
        "Business Type": v.business_type,
        "Primary URL": v.primary_url,
        "Date Evaluated": new Date(v.date_evaluated).toLocaleDateString(),
      };
      CRITERIA_KEYS.forEach((key) => {
        const def = CRITERIA_DEFINITIONS.find((d) => d.key === key)!;
        row[`${def.number}. ${def.label} (Summary)`] =
          v.criteria[key]?.summary || "";
        row[`${def.number}. ${def.label} (Narrative)`] =
          v.criteria[key]?.narrative || "";
      });
      return row;
    });

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Vendor Comparison");

    // Auto-size columns
    const colWidths = Object.keys(rows[0] || {}).map((key) => ({
      wch: Math.min(
        50,
        Math.max(key.length, ...rows.map((r) => (r[key] || "").length))
      ),
    }));
    ws["!cols"] = colWidths;

    XLSX.writeFile(wb, "vendor-comparison.xlsx");
  };

  const exportToCsv = () => {
    const rows = vendors.map((v) => {
      const row: Record<string, string> = {
        "Company Name": v.company_name,
        "Business Type": v.business_type,
        "Primary URL": v.primary_url,
        "Date Evaluated": new Date(v.date_evaluated).toLocaleDateString(),
      };
      CRITERIA_KEYS.forEach((key) => {
        const def = CRITERIA_DEFINITIONS.find((d) => d.key === key)!;
        row[`${def.number}. ${def.label} (Summary)`] =
          v.criteria[key]?.summary || "";
        row[`${def.number}. ${def.label} (Narrative)`] =
          v.criteria[key]?.narrative || "";
      });
      return row;
    });

    const ws = XLSX.utils.json_to_sheet(rows);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vendor-comparison.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (vendors.length === 0) return null;

  return (
    <div className="flex gap-2">
      <button
        onClick={exportToExcel}
        className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
      >
        Export Excel
      </button>
      <button
        onClick={exportToCsv}
        className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
      >
        Export CSV
      </button>
    </div>
  );
}
