import { CheckCircle2 } from 'lucide-react';

export function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="mtoast" role="status" key={toast.id}>
      <CheckCircle2 size={15} />
      <span>{toast.text}</span>
    </div>
  );
}
