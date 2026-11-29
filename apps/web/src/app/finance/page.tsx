"use client";

import React, { useState, useEffect } from "react";
import { Expense, Budget, ExpenseCategory } from "@planner/shared";
import { LocalStorageManager } from "@/lib/storage";

const CATEGORIES: ExpenseCategory[] = [
  "Housing",
  "Groceries",
  "Transportation",
  "Healthcare",
  "Utilities",
  "Dining & Leisure",
  "Education",
  "Personal",
  "Savings",
  "Miscellaneous"
];

export default function FinancePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  
  // New expense form fields
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("Groceries");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [notes, setNotes] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");

  // Budget form fields
  const [budgetCategory, setBudgetCategory] = useState<ExpenseCategory>("Groceries");
  const [budgetLimit, setBudgetLimit] = useState("");

  useEffect(() => {
    setExpenses(LocalStorageManager.getExpenses());
    setBudgets(LocalStorageManager.getBudgets());
  }, []);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newExpense: Expense = {
      id: "exp_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      title,
      amount: parseFloat(amount),
      category,
      date,
      notes,
      createdAt: Date.now()
    };

    const updated = [newExpense, ...expenses];
    setExpenses(updated);
    LocalStorageManager.saveExpenses(updated);

    setTitle("");
    setAmount("");
    setNotes("");
  };

  const handleDeleteExpense = (id: string) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    LocalStorageManager.saveExpenses(updated);
  };

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!budgetLimit) return;

    const existingIndex = budgets.findIndex(b => b.category === budgetCategory);
    let updated: Budget[];
    if (existingIndex >= 0) {
      updated = [...budgets];
      updated[existingIndex].monthlyLimit = parseFloat(budgetLimit);
    } else {
      updated = [...budgets, { category: budgetCategory, monthlyLimit: parseFloat(budgetLimit) }];
    }

    setBudgets(updated);
    LocalStorageManager.saveBudgets(updated);
    setBudgetLimit("");
  };

  const filteredExpenses = filterCategory === "All" 
    ? expenses 
    : expenses.filter(e => e.category === filterCategory);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Expense & Budget Tracker</h2>
          <p className="text-sm text-slate-500">Record purchases, monitor category limits, and inspect spending patterns</p>
        </div>
        <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Total Expenses</span>
          <span className="text-xl font-bold text-emerald-600">${totalSpent.toFixed(2)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Input Forms */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 text-base">+ Record New Expense</h3>
            <form onSubmit={handleAddExpense} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Title / Store</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Supermarket, Pharmacy"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Amount ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Notes (Optional)</label>
                <input
                  type="text"
                  placeholder="Payment method, invoice number, etc."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 text-white font-semibold rounded-lg text-sm hover:bg-emerald-700 transition shadow-sm"
              >
                Save Expense
              </button>
            </form>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-3 text-base">Set Monthly Category Budget</h3>
            <form onSubmit={handleSaveBudget} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <select
                  value={budgetCategory}
                  onChange={(e) => setBudgetCategory(e.target.value as ExpenseCategory)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Monthly Limit ($)</label>
                <input
                  type="number"
                  step="1"
                  required
                  placeholder="e.g. 350"
                  value={budgetLimit}
                  onChange={(e) => setBudgetLimit(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-slate-800 text-white font-medium rounded-lg text-xs hover:bg-slate-900 transition"
              >
                Update Budget Limit
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Budgets & Expenses */}
        <div className="lg:col-span-2 space-y-6">
          {budgets.length > 0 && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4 text-base">Monthly Category Progress</h3>
              <div className="space-y-4">
                {budgets.map((b) => {
                  const spent = expenses
                    .filter((e) => e.category === b.category)
                    .reduce((sum, e) => sum + e.amount, 0);
                  const pct = Math.min(Math.round((spent / b.monthlyLimit) * 100), 100);
                  const isOver = spent > b.monthlyLimit;

                  return (
                    <div key={b.category} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-slate-700">{b.category}</span>
                        <span className={isOver ? "text-rose-600 font-bold" : "text-slate-500"}>
                          ${spent.toFixed(2)} / ${b.monthlyLimit.toFixed(2)} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-2.5 rounded-full transition-all duration-300 ${
                            isOver ? "bg-rose-500" : pct > 80 ? "bg-amber-500" : "bg-emerald-500"
                          }`}
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <h3 className="font-bold text-slate-800 text-base">Transactions ({filteredExpenses.length})</h3>
              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-slate-500">Filter:</label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {filteredExpenses.length === 0 ? (
              <p className="text-sm text-slate-400 py-8 text-center">No expenses recorded matching the selected filter.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Title</th>
                      <th className="pb-3">Category</th>
                      <th className="pb-3 text-right">Amount</th>
                      <th className="pb-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredExpenses.map((exp) => (
                      <tr key={exp.id} className="hover:bg-slate-50 transition">
                        <td className="py-3 text-xs text-slate-500 whitespace-nowrap">{exp.date}</td>
                        <td className="py-3 font-medium text-slate-800">
                          {exp.title}
                          {exp.notes && <span className="block text-xs text-slate-400 font-normal">{exp.notes}</span>}
                        </td>
                        <td className="py-3">
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            {exp.category}
                          </span>
                        </td>
                        <td className="py-3 text-right font-bold text-slate-800 whitespace-nowrap">
                          ${exp.amount.toFixed(2)}
                        </td>
                        <td className="py-3 text-center">
                          <button
                            onClick={() => handleDeleteExpense(exp.id)}
                            className="text-xs text-rose-500 hover:text-rose-700 font-semibold"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
