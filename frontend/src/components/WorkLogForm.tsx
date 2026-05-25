import { useState } from 'react';
import type { WorkType } from '../types/worklog';
import { createWorkLog } from '../api/worklogApi';

interface Props {
  workTypes: WorkType[];
  onCreated: () => void;
}

export default function WorkLogForm({ workTypes, onCreated }: Props) {
  const [date, setDate] = useState('');
  const [workTypeId, setWorkTypeId] = useState('');
  const [volume, setVolume] = useState('');
  const [performerName, setPerformerName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!date) {
      setSubmitError('Укажите дату');
      return;
    }
    if (!workTypeId) {
      setSubmitError('Выберите вид работ');
      return;
    }
    const vol = Number(volume);
    if (!volume || vol <= 0) {
      setSubmitError('Объём должен быть больше 0');
      return;
    }
    if (!performerName.trim()) {
      setSubmitError('Укажите исполнителя');
      return;
    }

    setIsSubmitting(true);
    try {
      await createWorkLog({
        date,
        workTypeId,
        volume: vol,
        performerName: performerName.trim(),
      });
      setVolume('');
      setPerformerName('');
      onCreated();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Ошибка при создании записи');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <label>
          Дата<br />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Вид работ<br />
          <select value={workTypeId} onChange={(e) => setWorkTypeId(e.target.value)}>
            <option value="">-- Выберите --</option>
            {workTypes.map((wt) => (
              <option key={wt.id} value={wt.id}>
                {wt.name} ({wt.unit})
              </option>
            ))}
          </select>
        </label>
        <label>
          Объём<br />
          <input type="number" value={volume} onChange={(e) => setVolume(e.target.value)} />
        </label>
        <label>
          Исполнитель<br />
          <input
            type="text"
            value={performerName}
            onChange={(e) => setPerformerName(e.target.value)}
          />
        </label>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Добавление...' : 'Добавить'}
        </button>
      </div>
      {submitError && <p style={{ color: 'red' }}>{submitError}</p>}
    </form>
  );
}
