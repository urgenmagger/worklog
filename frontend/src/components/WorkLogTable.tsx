import type { WorkLog } from '../types/worklog';

interface Props {
  workLogs: WorkLog[];
  onDelete?: (id: string) => void;
}

export default function WorkLogTable({ workLogs, onDelete }: Props) {
  if (workLogs.length === 0) {
    return <p>Записей пока нет</p>;
  }

  return (
    <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>Дата</th>
          <th>Вид работ</th>
          <th>Объём</th>
          <th>Исполнитель</th>
          {onDelete && <th></th>}
        </tr>
      </thead>
      <tbody>
        {workLogs.map((wl) => (
          <tr key={wl.id}>
            <td>{new Date(wl.date).toLocaleDateString('ru-RU')}</td>
            <td>{wl.workType.name}</td>
            <td>{wl.volume} {wl.workType.unit}</td>
            <td>{wl.performerName}</td>
            {onDelete && (
              <td>
                <button onClick={() => onDelete(wl.id)}>Удалить</button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
