export default function ProgressBar({
  value = 0,
  max = 100,
  colorClass = 'from-[#60A5FA] to-[#A78BFA]',
  heightClass = 'h-3.5',
  label,
}) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className="w-full" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'Progress'}>
      <div className={`w-full ${heightClass} bg-[#E6EEFA] rounded-full overflow-hidden p-0.5`}>
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorClass} transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
