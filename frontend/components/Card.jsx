export default function Card({ children, className = '' }) {
  return <div className={`rounded-3xl border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur ${className}`}>{children}</div>;
}
