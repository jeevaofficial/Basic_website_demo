import type { EnquirySubmission } from '../types';

const STORAGE_KEY = 'lumen_learning_hub_enquiries';

export function saveEnquirySubmission(
  entry: Omit<EnquirySubmission, 'id' | 'submittedAt'>
): EnquirySubmission {
  const record: EnquirySubmission = {
    ...entry,
    id: `LMN-${Date.now().toString(36).toUpperCase().slice(-5)}`,
    submittedAt: new Date().toISOString(),
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const existing: EnquirySubmission[] = raw ? JSON.parse(raw) : [];
    const updated = [record, ...existing].slice(0, 20);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }

  return record;
}
