"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LocalStorageManager } from "@/lib/storage";
import { Expense, Medication, DoseRecord } from "@planner/shared";

export default function DashboardPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [meds, setMeds] = useState<Medication[]>([]);
  const [doses, setDoses] = useState<DoseRecord[]>([]);

  useEffect(() => {
    setExpenses(LocalStorageManager.getExpenses());
    setMeds(LocalStorageManager.getMedications());
    setDoses(LocalStorageManager.getDoseRecords());
  }, []);

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const activeMeds = meds.filter((m) => m.active);
  const todayStr = new Date().toISOString().split("T")[0];
  const todayDoses = doses.filter((d) => d.scheduledTime.startsWith(todayStr));
  const takenCount = todayDoses.filter((d) => d.status === "taken").length;

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-md">
        <h2 className="text-2xl font-bold">Daily Balance & Health Hub</h2>
        <p className="text-emerald-100 text-sm mt-1">
          Your dual-track personal manager. Track spending and maintain medication compliance securely on your device.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Tracked Expenses</p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-2">${totalSpent.toFixed(2)}</p>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-500">{expenses.length} entries recorded</span>
            <Link href="/finance" className="text-emerald-700 font-semibold hover:underline">Manage &rarr;</Link>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Prescriptions</p>
          <p className="text-3xl font-extrabold text-blue-600 mt-2">{activeMeds.length}</p>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-500">{todayDoses.length} doses logged today</span>
            <Link href="/health" className="text-blue-700 font-semibold hover:underline">Schedule &rarr;</Link>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Today Adherence</p>
          <p className="text-3xl font-extrabold text-purple-600 mt-2">
            {todayDoses.length ? `${Math.round((takenCount / todayDoses.length) * 100)}%` : "100%"}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-500">{takenCount} of {todayDoses.length} completed</span>
            <Link href="/health" className="text-purple-700 font-semibold hover:underline">Log Doses &rarr;</Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 text-lg">Recent Expenses</h3>
              <Link href="/finance" className="text-xs font-semibold text-emerald-600 hover:underline">View All</Link>
            </div>
            {expenses.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">No expenses recorded yet. Start by logging one!</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {expenses.slice(0, 4).map((e) => (
                  <div key={e.id} className="py-2.5 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-800 text-sm">{e.title}</p>
                      <p className="text-xs text-slate-400">{e.category} &bull; {e.date}</p>
                    </div>
                    <span className="font-bold text-slate-700 text-sm">${e.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link href="/finance" className="mt-4 block text-center w-full py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-semibold hover:bg-emerald-100 transition">
            + Log New Expense
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 text-lg">Medication Plan</h3>
              <Link href="/health" className="text-xs font-semibold text-blue-600 hover:underline">Full Schedule</Link>
            </div>
            {activeMeds.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">No medications scheduled yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {activeMeds.slice(0, 4).map((m) => (
                  <div key={m.id} className="py-2.5 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-800 text-sm">{m.name} <span className="text-xs text-slate-500">({m.dosage})</span></p>
                      <p className="text-xs text-slate-400">{m.frequency} &bull; {m.scheduleTimes.join(", ")}</p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700">Scheduled</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link href="/health" className="mt-4 block text-center w-full py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 transition">
            + Manage Medications
          </Link>
        </div>
      </div>
    </div>
  );
}
