import { Expense, Budget, Medication, DoseRecord } from '@planner/shared';

const EXPENSES_KEY = 'fhp_expenses_v1';
const BUDGETS_KEY = 'fhp_budgets_v1';
const MEDS_KEY = 'fhp_medications_v1';
const LOGS_KEY = 'fhp_dose_logs_v1';

export class LocalStorageManager {
  static getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(EXPENSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveExpenses(items: Expense[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(items));
  }

  static getBudgets(): Budget[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(BUDGETS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveBudgets(items: Budget[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(BUDGETS_KEY, JSON.stringify(items));
  }

  static getMedications(): Medication[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(MEDS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveMedications(items: Medication[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(MEDS_KEY, JSON.stringify(items));
  }

  static getDoseRecords(): DoseRecord[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(LOGS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveDoseRecords(items: DoseRecord[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(LOGS_KEY, JSON.stringify(items));
  }

  static exportFullBackup(): string {
    const backup = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      expenses: this.getExpenses(),
      budgets: this.getBudgets(),
      medications: this.getMedications(),
      doseRecords: this.getDoseRecords()
    };
    return JSON.stringify(backup, null, 2);
  }

  static importFullBackup(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed.expenses)) this.saveExpenses(parsed.expenses);
      if (Array.isArray(parsed.budgets)) this.saveBudgets(parsed.budgets);
      if (Array.isArray(parsed.medications)) this.saveMedications(parsed.medications);
      if (Array.isArray(parsed.doseRecords)) this.saveDoseRecords(parsed.doseRecords);
      return true;
    } catch {
      return false;
    }
  }

  static exportExpensesToCSV(): string {
    const expenses = this.getExpenses();
    if (!expenses.length) return 'ID,Title,Amount,Category,Date,Notes\n';
    const rows = expenses.map(e => [
      e.id,
      \,
      e.amount.toFixed(2),
      e.category,
      e.date,
      \
    ].join(','));
    return ['ID,Title,Amount,Category,Date,Notes', ...rows].join('\n');
  }

  static clearAll(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(EXPENSES_KEY);
    localStorage.removeItem(BUDGETS_KEY);
    localStorage.removeItem(MEDS_KEY);
    localStorage.removeItem(LOGS_KEY);
  }
}
