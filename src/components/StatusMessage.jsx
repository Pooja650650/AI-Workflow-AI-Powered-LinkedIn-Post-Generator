import { Check, CircleAlert, ExternalLink } from 'lucide-react';

export default function StatusMessage({ type, message, urn }) {
  const succeeded = type === 'success';
  return (
    <div className={`status-message ${succeeded ? 'status-success' : 'status-error'}`} role={succeeded ? 'status' : 'alert'}>
      <span className="status-icon">{succeeded ? <Check size={17} strokeWidth={2.7} /> : <CircleAlert size={17} />}</span>
      <div className="status-copy">
        <strong>{message}</strong>
        {succeeded && urn && <span className="status-urn">Post reference: {urn}</span>}
      </div>
      {succeeded && <ExternalLink className="status-link-icon" size={15} aria-hidden="true" />}
    </div>
  );
}
