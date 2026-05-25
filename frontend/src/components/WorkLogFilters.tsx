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
    <div className="filter-grid">
      <div className="field">
        <label>Дата от</label>
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
      </div>
      <div className="field">
        <label>Дата до</label>
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
      </div>
      <div className="filter-actions">
        <button className="btn btn-primary" onClick={() => onApply(dateFrom, dateTo)}>
          Применить
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Сбросить
        </button>
      </div>
    </div>
  );
}
