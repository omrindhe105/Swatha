export default function Button({ children, className = '', ...props }) {
  return <button className={`rounded-2xl bg-calm-teal px-5 py-3 font-semibold text-white transition hover:opacity-90 ${className}`} {...props}>{children}</button>;
}
