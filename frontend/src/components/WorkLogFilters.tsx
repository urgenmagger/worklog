import { useState } from 'react';

interface Props {
  onApply: (dateFrom: string, dateTo: string) => void;
  onReset: () => void;
}

export default function WorkLogFilters({ onApply, onReset }: Props) {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const handleReset = () => {
    setDateFrom('');
    setDateTo('');
    onReset();
  };

  return (
    <div style={{ marginBottom: 16, display: 'flex', gap: 8, alignItems: 'flex-end' }}>
      <label>
        Дата от<br />
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
      </label>
      <label>
        Дата до<br />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
      </label>
      <button onClick={() => onApply(dateFrom, dateTo)}>Применить</button>
      <button onClick={handleReset}>Сбросить</button>
    </div>
  );
}
