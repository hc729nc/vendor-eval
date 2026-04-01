"use client";

import { useState } from "react";
import { Vendor, SUMMARY_CRITERIA_KEYS, CRITERIA_KEYS } from "@/lib/types";
import { CRITERIA_DEFINITIONS } from "@/lib/criteria";
import ExportButton from "./ExportButton";

interface ComparisonTableProps {
  vendors: Vendor[];
  onDelete: (id: string) => void;
}

const GROUP_ORDER: ("B2C" | "B2B" | "Both")[] = ["B2C", "B2B", "Both"];

const SUMMARY_LABELS = SUMMARY_CRITERIA_KEYS.map(
  (key) => CRITERIA_DEFINITIONS.find((d) => d.key === key)!
);

export default function ComparisonTable({
  vendors,
  onDelete,
}: ComparisonTableProps) {
  const [expandedVendor, setExpandedVendor] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const grouped = GROUP_ORDER.map((type) => ({
    type,
    vendors: vendors
      .filter((v) => v.business_type === type)
      .sort(
        (a, b) =>
          new Date(b.date_evaluated).getTime() -
          new Date(a.date_evaluated).getTime()
      ),
  })).filter((g) => g.vendors.length > 0);

  if (vendors.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No vendors evaluated yet.</p>
        <p className="text-sm mt-1">
          Use the form above to evaluate your first AI tax startup.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Vendor Comparison Table
        </h2>
        <ExportButton vendors={vendors} />
      </div>

      {grouped.map(({ type, vendors: groupVendors }) => (
        <div key={type}>
          <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {type}
            </span>
            <span className="text-gray-400 text-sm font-normal">
              ({groupVendors.length}{" "}
              {groupVendors.length === 1 ? "vendor" : "vendors"})
            </span>
          </h3>

          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Company
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Date
                  </th>
                  {SUMMARY_LABELS.map((def) => (
                    <th
                      key={def.key}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                      title={def.label}
                    >
                      {def.number}. {def.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {groupVendors.map((vendor) => (
                  <>
                    <tr key={vendor.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                        <a
                          href={vendor.primary_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {vendor.company_name}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">
                        {new Date(vendor.date_evaluated).toLocaleDateString()}
                      </td>
                      {SUMMARY_CRITERIA_KEYS.map((key) => (
                        <td
                          key={key}
                          className="px-4 py-3 text-sm text-gray-600 max-w-[200px]"
                        >
                          <span className="line-clamp-2">
                            {vendor.criteria[key]?.summary || "—"}
                          </span>
                        </td>
                      ))}
                      <td className="px-4 py-3 text-sm whitespace-nowrap space-x-2">
                        <button
                          onClick={() =>
                            setExpandedVendor(
                              expandedVendor === vendor.id
                                ? null
                                : vendor.id
                            )
                          }
                          className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                        >
                          {expandedVendor === vendor.id
                            ? "Collapse"
                            : "Expand"}
                        </button>
                        {confirmDelete === vendor.id ? (
                          <span className="inline-flex gap-1">
                            <button
                              onClick={() => {
                                onDelete(vendor.id);
                                setConfirmDelete(null);
                              }}
                              className="text-red-600 hover:text-red-800 text-xs font-medium"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setConfirmDelete(null)}
                              className="text-gray-500 hover:text-gray-700 text-xs font-medium"
                            >
                              Cancel
                            </button>
                          </span>
                        ) : (
                          <button
                            onClick={() => setConfirmDelete(vendor.id)}
                            className="text-red-500 hover:text-red-700 text-xs font-medium"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                    {expandedVendor === vendor.id && (
                      <tr key={`${vendor.id}-expanded`}>
                        <td
                          colSpan={9}
                          className="px-6 py-4 bg-gray-50"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {CRITERIA_KEYS.map((key) => {
                              const def = CRITERIA_DEFINITIONS.find(
                                (d) => d.key === key
                              )!;
                              return (
                                <div
                                  key={key}
                                  className="bg-white p-4 rounded-md border border-gray-200"
                                >
                                  <h4 className="text-sm font-semibold text-gray-800 mb-1">
                                    {def.number}. {def.label}
                                  </h4>
                                  <p className="text-sm text-gray-600">
                                    {vendor.criteria[key]?.narrative || "N/A"}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
