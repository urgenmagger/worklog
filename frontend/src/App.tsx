import { useEffect, useState } from 'react';

interface WorkType {
  id: string;
  name: string;
}

function App() {
  const [healthStatus, setHealthStatus] = useState<string>('Проверка...');
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) =>
        setHealthStatus(
          data.status === 'ok' ? 'Backend доступен' : 'Backend недоступен',
        ),
      )
      .catch(() => setHealthStatus('Backend недоступен'));
  }, []);

  useEffect(() => {
    fetch('/api/work-types')
      .then((res) => {
        if (!res.ok) throw new Error('Failed');
        return res.json();
      })
      .then((data) => setWorkTypes(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h1>Журнал работ</h1>
      <p>Статус: {healthStatus}</p>

      <h2>Виды работ</h2>
      {error && <p style={{ color: 'red' }}>Ошибка загрузки: {error}</p>}
      <ul>
        {workTypes.map((wt) => (
          <li key={wt.id}>{wt.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
