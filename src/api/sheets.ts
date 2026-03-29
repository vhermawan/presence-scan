import { APPS_SCRIPT_URL, ADMIN_KEY } from '../config';
import type { Student, PresenceResult } from '../types';

function buildUrl(params: Record<string, string>): string {
  const url = new URL(APPS_SCRIPT_URL);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  return url.toString();
}

export async function getStudents(): Promise<Student[]> {
  const url = buildUrl({ action: 'getStudents', adminKey: ADMIN_KEY });
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.students as Student[];
}

export async function addStudent(name: string, nim: string): Promise<void> {
  const url = buildUrl({ action: 'addStudent', adminKey: ADMIN_KEY, name, nim });
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
}

export async function markPresence(nim: string, token: string): Promise<PresenceResult> {
  const url = buildUrl({ action: 'markPresence', nim, token });
  const res = await fetch(url);
  const data = await res.json();
  return data as PresenceResult;
}

export async function checkNim(nim: string): Promise<{ exists: boolean; name?: string }> {
  const url = buildUrl({ action: 'checkNim', nim });
  const res = await fetch(url);
  const data = await res.json();
  return data;
}

export async function resetPresence(nim: string): Promise<void> {
  const url = buildUrl({ action: 'resetPresence', adminKey: ADMIN_KEY, nim });
  const res = await fetch(url);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
}
