import { useCallback, useEffect, useState } from 'react';

interface WorkType {
  id: string;
  name: string;
  unit: string;
}

interface WorkLog {
  id: string;
  date: string;
  volume: number;
  performerName: string;
  workType: WorkType;
  workTypeId: string;
}

function App() {
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [date, setDate] = useState('');
  const [workTypeId, setWorkTypeId] = useState('');
  const [volume, setVolume] = useState('');
  const [performerName, setPerformerName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    const [typesRes, logsRes] = await Promise.all([
      fetch('/api/work-types').then((res) => {
        if (!res.ok) throw new Error('Failed to fetch work types');
        return res.json();
      }),
      fetch('/api/work-logs').then((res) => {
        if (!res.ok) throw new Error('Failed to fetch work logs');
        return res.json();
      }),
    ]);
    setWorkTypes(typesRes);
    setWorkLogs(logsRes);
  }, []);

  useEffect(() => {
    fetchData()
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [fetchData]);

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
      const res = await fetch('/api/work-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          workTypeId,
          volume: vol,
          performerName: performerName.trim(),
        }),
      });
      if (!res.ok) throw new Error('Failed to create work log');
      setVolume('');
      setPerformerName('');
      await fetchData();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Ошибка при создании записи');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Журнал работ</h1>

      {!isLoading && !error && (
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
      )}

      {isLoading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка загрузки: {error}</p>}

      {!isLoading && !error && workLogs.length === 0 && (
        <p>Записей пока нет</p>
      )}

      {!isLoading && !error && workLogs.length > 0 && (
        <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Дата</th>
              <th>Вид работ</th>
              <th>Объём</th>
              <th>Исполнитель</th>
            </tr>
          </thead>
          <tbody>
            {workLogs.map((wl) => (
              <tr key={wl.id}>
                <td>{new Date(wl.date).toLocaleDateString('ru-RU')}</td>
                <td>{wl.workType.name}</td>
                <td>{wl.volume} {wl.workType.unit}</td>
                <td>{wl.performerName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
