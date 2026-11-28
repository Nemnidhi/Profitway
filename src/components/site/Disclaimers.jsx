/** The four standard lines. Compact in the footer; as a block on the privacy & disclaimer page. */
export default function Disclaimers({ t, compact = false, only }) {
  const keys = only || ["mf", "insurance", "property", "general"];
  if (compact) {
    return (
      <div className="space-y-1.5 text-xs leading-relaxed text-brand-100/70">
        {keys.map((key) => (
          <p key={key}>{t.disclaimers[key]}</p>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-2 rounded-xl border border-brand-100 bg-brand-50/60 p-4 text-sm leading-relaxed text-muted">
      {keys.map((key) => (
        <p key={key}>{t.disclaimers[key]}</p>
      ))}
    </div>
  );
}
