export type DoseTime = string; // HH:mm format, e.g. 08:00

export interface Medication {
  id: string;
  name: string;
  dosage: string; // e.g. 500 mg, 1 capsule
  frequency: string; // e.g. Daily, Twice daily
  scheduleTimes: DoseTime[];
  instructions?: string; // e.g. Take after meal
  active: boolean;
  createdAt: number;
}

export interface DoseRecord {
  id: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  scheduledTime: string; // YYYY-MM-DD HH:mm
  actionTime: number; // timestamp
  status: 'taken' | 'skipped';
  note?: string;
}

export interface DailyAdherence {
  date: string;
  scheduledCount: number;
  takenCount: number;
  skippedCount: number;
  scorePercentage: number;
}
