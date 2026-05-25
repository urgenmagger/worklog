import { useCallback, useEffect, useState } from 'react';
import { deleteWorkLog, getWorkLogs, getWorkTypes } from './api/worklogApi';
import type { WorkLog, WorkType } from './types/worklog';
import WorkLogForm from './components/WorkLogForm';
import WorkLogFilters from './components/WorkLogFilters';
import WorkLogTable from './components/WorkLogTable';

function App() {
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWorkLogs = useCallback(async (dateFrom?: string, dateTo?: string) => {
    const logs = await getWorkLogs({ dateFrom, dateTo });
    setWorkLogs(logs);
  }, []);

  useEffect(() => {
    Promise.all([getWorkTypes(), getWorkLogs()])
      .then(([types, logs]) => {
        setWorkTypes(types);
        setWorkLogs(logs);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  const handleCreated = useCallback(() => {
    fetchWorkLogs();
  }, [fetchWorkLogs]);

  const handleDelete = useCallback(
    async (id: string) => {
      await deleteWorkLog(id);
      fetchWorkLogs();
    },
    [fetchWorkLogs],
  );

  return (
    <div>
      <h1>Журнал работ</h1>

      {!isLoading && !error && (
        <WorkLogForm workTypes={workTypes} onCreated={handleCreated} />
      )}

      {!isLoading && !error && (
        <WorkLogFilters
          onApply={fetchWorkLogs}
          onReset={() => fetchWorkLogs()}
        />
      )}

      {isLoading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка загрузки: {error}</p>}

      {!isLoading && !error && (
        <WorkLogTable workLogs={workLogs} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default App;
