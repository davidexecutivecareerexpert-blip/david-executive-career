export default function Logo({ className = 'h-10', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <img
      src="/logo.png"
      alt="David Executive Career"
      className={`${className} w-auto object-contain ${dark ? 'invert' : ''}`}
    />
  )
}
