export interface WorkType {
  id: string;
  name: string;
  unit: string;
}

export interface WorkLog {
  id: string;
  date: string;
  volume: number;
  performerName: string;
  workType: WorkType;
  workTypeId: string;
}

export interface CreateWorkLogPayload {
  date: string;
  workTypeId: string;
  volume: number;
  performerName: string;
}
