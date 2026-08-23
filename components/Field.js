import { C } from '@/lib/palette';

export default function Field({ label, children, className = '' }) {
  return (
    <div className={className}>
      <label className="block text-xs uppercase tracking-wide mb-1.5" style={{ color: C.mauve }}>
        {label}
      </label>
      {children}
    </div>
  );
}
