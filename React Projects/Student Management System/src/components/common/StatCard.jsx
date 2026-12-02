export function StatCard({ label, value, hint, icon: Icon, tone = 'indigo' }) {
  return (
    <div className="stat-card">
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {hint && <div className="stat-hint">{hint}</div>}
      </div>
      {Icon && (
        <div className={`stat-icon ${tone}`} aria-hidden="true">
          <Icon />
        </div>
      )}
    </div>
  );
}
