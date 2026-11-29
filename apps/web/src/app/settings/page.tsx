"use client";

import React, { useState } from "react";
import { LocalStorageManager } from "@/lib/storage";

export default function SettingsPage() {
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleExportCSV = () => {
    const csvContent = LocalStorageManager.exportExpensesToCSV();
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `expenses_export_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    const jsonContent = LocalStorageManager.exportFullBackup();
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `planner_backup_${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = LocalStorageManager.importFullBackup(content);
      if (success) {
        setImportStatus("Backup successfully restored! Refreshing data...");
        setTimeout(() => window.location.reload(), 1200);
      } else {
        setImportStatus("Invalid backup file format. Please check the JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const handleClearAll = () => {
    if (confirm("Are you sure you want to erase all local data? This action cannot be undone.")) {
      LocalStorageManager.clearAll();
      alert("All local data has been erased.");
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Privacy & Data Management</h2>
        <p className="text-sm text-slate-500">
          Your data belongs to you. Export, restore, or wipe your records locally at any time.
        </p>
      </div>

      {/* Privacy Guarantee Card */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
            ✓
          </div>
          <h3 className="font-bold text-emerald-950 text-base">Privacy-First Architecture</h3>
        </div>
        <p className="text-sm text-emerald-800 leading-relaxed">
          This application operates with zero external telemetry and requires no mandatory cloud account. All financial ledger entries, monthly budgets, prescription schedules, and dose logs remain exclusively inside your local browser database.
        </p>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h4 className="font-bold text-slate-800 text-base">Export Expenses (CSV)</h4>
            <p className="text-xs text-slate-500 mt-1">
              Download your complete transaction ledger formatted for Microsoft Excel, Google Sheets, or Numbers.
            </p>
          </div>
          <button
            onClick={handleExportCSV}
            className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-sm transition shadow-sm"
          >
            Download CSV Spreadsheet
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h4 className="font-bold text-slate-800 text-base">Full Backup (JSON)</h4>
            <p className="text-xs text-slate-500 mt-1">
              Export an archive containing your expenses, budgets, medication lists, and historical dosing records.
            </p>
          </div>
          <button
            onClick={handleExportJSON}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm transition shadow-sm"
          >
            Download Full JSON Backup
          </button>
        </div>
      </div>

      {/* Restore & Wipe Section */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h4 className="font-bold text-slate-800 text-base">Restore Data from Backup</h4>
          <p className="text-xs text-slate-500 mt-1">
            Import a previously exported JSON backup file to restore your finances and medication routines.
          </p>
        </div>

        <label className="block w-full border-2 border-dashed border-slate-300 rounded-xl p-6 text-center cursor-pointer hover:border-slate-400 transition">
          <input
            type="file"
            accept=".json"
            onChange={handleImportJSON}
            className="hidden"
          />
          <span className="text-sm font-semibold text-slate-700">Click to select backup .json file</span>
          <span className="block text-xs text-slate-400 mt-1">Replaces current records with backup contents</span>
        </label>

        {importStatus && (
          <p className="text-sm font-medium text-emerald-700 bg-emerald-50 p-3 rounded-lg border border-emerald-200">
            {importStatus}
          </p>
        )}

        <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h5 className="font-bold text-rose-600 text-sm">Danger Zone: Reset Application Data</h5>
            <p className="text-xs text-slate-400 mt-0.5">
              Permanently delete all stored financial transactions, budget limits, and medication schedules.
            </p>
          </div>
          <button
            onClick={handleClearAll}
            className="px-4 py-2 bg-rose-50 border border-rose-200 text-rose-700 font-semibold rounded-lg text-xs hover:bg-rose-100 transition whitespace-nowrap"
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
}
