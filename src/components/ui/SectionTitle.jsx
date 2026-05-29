export default function SectionTitle({ label, title, subtitle, light = false }) {
  return (
    <div className="text-center mb-14">
      {label && (
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">
          {label}
        </span>
      )}
      <h2 className={`font-heading font-bold text-4xl mt-2 ${light ? 'text-white' : 'text-primary'}`}>
        {title}
      </h2>
      <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
      {subtitle && (
        <p className={`mt-4 text-base max-w-xl mx-auto ${light ? 'text-white/70' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}