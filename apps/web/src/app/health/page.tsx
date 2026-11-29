"use client";

import React, { useState, useEffect } from "react";
import { Medication, DoseRecord } from "@planner/shared";
import { LocalStorageManager } from "@/lib/storage";

export default function HealthPage() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [doseRecords, setDoseRecords] = useState<DoseRecord[]>([]);

  // Add Medication form
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [timesInput, setTimesInput] = useState("08:00");
  const [instructions, setInstructions] = useState("");

  const todayStr = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setMedications(LocalStorageManager.getMedications());
    setDoseRecords(LocalStorageManager.getDoseRecords());
  }, []);

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dosage) return;

    const times = timesInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newMed: Medication = {
      id: "med_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      name,
      dosage,
      frequency,
      scheduleTimes: times.length > 0 ? times : ["08:00"],
      instructions,
      active: true,
      createdAt: Date.now()
    };

    const updated = [newMed, ...medications];
    setMedications(updated);
    LocalStorageManager.saveMedications(updated);

    setName("");
    setDosage("");
    setInstructions("");
    setTimesInput("08:00");
  };

  const handleToggleMedStatus = (id: string) => {
    const updated = medications.map((m) =>
      m.id === id ? { ...m, active: !m.active } : m
    );
    setMedications(updated);
    LocalStorageManager.saveMedications(updated);
  };

  const handleDeleteMedication = (id: string) => {
    const updated = medications.filter((m) => m.id !== id);
    setMedications(updated);
    LocalStorageManager.saveMedications(updated);
  };

  const handleLogDose = (med: Medication, scheduledTime: string, status: "taken" | "skipped") => {
    const existingIndex = doseRecords.findIndex(
      (d) => d.medicationId === med.id && d.scheduledTime === scheduledTime
    );

    let updated: DoseRecord[];
    const newRecord: DoseRecord = {
      id: "log_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      medicationId: med.id,
      medicationName: med.name,
      dosage: med.dosage,
      scheduledTime,
      actionTime: Date.now(),
      status
    };

    if (existingIndex >= 0) {
      updated = [...doseRecords];
      updated[existingIndex] = newRecord;
    } else {
      updated = [newRecord, ...doseRecords];
    }

    setDoseRecords(updated);
    LocalStorageManager.saveDoseRecords(updated);
  };

  // Compile today's scheduled doses from active medications
  const todaySlots: {
    med: Medication;
    slotTime: string;
    fullScheduledTime: string;
    status: "taken" | "skipped" | "pending";
  }[] = [];

  medications
    .filter((m) => m.active)
    .forEach((med) => {
      med.scheduleTimes.forEach((time) => {
        const fullTime = `${todayStr} ${time}`;
        const record = doseRecords.find(
          (d) => d.medicationId === med.id && d.scheduledTime === fullTime
        );
        todaySlots.push({
          med,
          slotTime: time,
          fullScheduledTime: fullTime,
          status: record ? record.status : "pending"
        });
      });
    });

  // Sort slots chronologically
  todaySlots.sort((a, b) => a.slotTime.localeCompare(b.slotTime));

  const takenTodayCount = todaySlots.filter((s) => s.status === "taken").length;
  const adherenceRate = todaySlots.length > 0
    ? Math.round((takenTodayCount / todaySlots.length) * 100)
    : 100;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Medication & Health Routine</h2>
          <p className="text-sm text-slate-500">
            Maintain daily dose schedules with privacy-first client-side logs
          </p>
        </div>
        <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Today Adherence</span>
          <span className="text-xl font-bold text-blue-600">{adherenceRate}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Schedule New Prescriptions */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-base">+ Add Medication / Vitamin</h3>
            <form onSubmit={handleAddMedication} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Medication Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Amoxicillin, Vitamin D3"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Dosage</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 500mg, 1 tab"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Twice daily">Twice daily</option>
                    <option value="Three times daily">Three times daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="As needed">As needed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Times (24h, comma separated)
                </label>
                <input
                  type="text"
                  placeholder="08:00, 20:00"
                  value={timesInput}
                  onChange={(e) => setTimesInput(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Instructions (Optional)</label>
                <input
                  type="text"
                  placeholder="Take with water, after breakfast, etc."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-lg text-sm hover:bg-blue-700 transition shadow-sm"
              >
                Save Schedule
              </button>
            </form>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 leading-relaxed">
            <p className="font-bold mb-1">Important Safety Reminder:</p>
            This module is an organizational tool stored exclusively on your device. It does not replace medical supervision. Always follow the explicit instructions on your prescription label.
          </div>
        </div>

        {/* Right Column: Today's Dose Checklist & Active Roster */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Checklist */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-bold text-slate-800 text-base">Today&apos;s Checklist &bull; {todayStr}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {takenTodayCount} of {todaySlots.length} completed
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                {todaySlots.length} Scheduled
              </span>
            </div>

            {todaySlots.length === 0 ? (
              <p className="text-sm text-slate-400 py-8 text-center">
                No active medication routines scheduled for today.
              </p>
            ) : (
              <div className="space-y-3">
                {todaySlots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {slot.slotTime}
                        </span>
                        <span className="font-semibold text-slate-800 text-sm">{slot.med.name}</span>
                        <span className="text-xs text-slate-500">({slot.med.dosage})</span>
                      </div>
                      {slot.med.instructions && (
                        <p className="text-xs text-slate-400 mt-1">{slot.med.instructions}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => handleLogDose(slot.med, slot.fullScheduledTime, "taken")}
                        className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
                          slot.status === "taken"
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-slate-100 text-slate-700 hover:bg-emerald-100 hover:text-emerald-800"
                        }`}
                      >
                        {slot.status === "taken" ? "✓ Taken" : "Mark Taken"}
                      </button>
                      <button
                        onClick={() => handleLogDose(slot.med, slot.fullScheduledTime, "skipped")}
                        className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
                          slot.status === "skipped"
                            ? "bg-amber-600 text-white shadow-sm"
                            : "bg-slate-100 text-slate-700 hover:bg-amber-100 hover:text-amber-800"
                        }`}
                      >
                        {slot.status === "skipped" ? "Skipped" : "Skip"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Medications Roster */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-base">
              Prescription Roster ({medications.length})
            </h3>
            {medications.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center">No medications recorded yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {medications.map((m) => (
                  <div key={m.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-800 text-sm">{m.name}</span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {m.dosage}
                        </span>
                        {!m.active && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-500">
                            Inactive
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        {m.frequency} &bull; Scheduled at: {m.scheduleTimes.join(", ")}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleMedStatus(m.id)}
                        className="text-xs text-slate-500 hover:text-slate-800 font-medium"
                      >
                        {m.active ? "Pause" : "Resume"}
                      </button>
                      <button
                        onClick={() => handleDeleteMedication(m.id)}
                        className="text-xs text-rose-500 hover:text-rose-700 font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
