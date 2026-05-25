import type { CreateWorkLogPayload, WorkLog, WorkType } from '../types/worklog';

export async function getWorkTypes(): Promise<WorkType[]> {
  const res = await fetch('/api/work-types');
  if (!res.ok) throw new Error('Failed to fetch work types');
  return res.json();
}

export async function getWorkLogs(params?: {
  dateFrom?: string;
  dateTo?: string;
}): Promise<WorkLog[]> {
  const searchParams = new URLSearchParams();
  if (params?.dateFrom) searchParams.append('dateFrom', params.dateFrom);
  if (params?.dateTo) searchParams.append('dateTo', params.dateTo);
  const query = searchParams.toString();
  const url = query ? `/api/work-logs?${query}` : '/api/work-logs';

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch work logs');
  return res.json();
}

export async function createWorkLog(payload: CreateWorkLogPayload): Promise<WorkLog> {
  const res = await fetch('/api/work-logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to create work log');
  return res.json();
}

export async function deleteWorkLog(id: string): Promise<void> {
  const res = await fetch(`/api/work-logs/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete work log');
}
