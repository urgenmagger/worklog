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
    <div className="container">
      <h1 className="header-title">Журнал работ</h1>
      <p className="subtitle">Учёт выполненных строительных работ</p>

      {isLoading && <p className="loading-state">Загрузка...</p>}
      {error && <p className="error-state">Ошибка загрузки: {error}</p>}

      {!isLoading && !error && (
        <div className="card">
          <h2 className="card-title">Добавить запись</h2>
          <WorkLogForm workTypes={workTypes} onCreated={handleCreated} />
        </div>
      )}

      {!isLoading && !error && (
        <div className="card">
          <h2 className="card-title">Фильтр по дате</h2>
          <WorkLogFilters
            onApply={fetchWorkLogs}
            onReset={() => fetchWorkLogs()}
          />
        </div>
      )}

      {!isLoading && !error && (
        <div className="card">
          <h2 className="card-title">Записи журнала</h2>
          <WorkLogTable workLogs={workLogs} onDelete={handleDelete} />
        </div>
      )}
    </div>
  );
}

export default App;
