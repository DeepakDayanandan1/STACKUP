import { FiInbox } from 'react-icons/fi';

export function EmptyState({
  icon: Icon = FiInbox,
  title = 'No records found',
  description = 'There are no items to display right now.',
  action = null,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        <Icon />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-desc">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
