import { Button } from '@carbon/react';

export default function EmptyState({ icon: Icon, title, message, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      {Icon ? <Icon size={48} aria-hidden="true" /> : null}
      <h4>{title}</h4>
      {message ? <p>{message}</p> : null}
      {onAction ? (
        <Button kind="tertiary" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
