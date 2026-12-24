export default function ResultsStrip() {
  const stats = [["40/40", "tests passing"], ["99.0%", "line coverage"], ["97.4%", "branch coverage"]];
  return (
    <section className="bg-slate-950 px-8 py-14 text-center text-white">
      <p className="mb-6 text-sm text-slate-400">VERISAFE results on an NXP S32K144-based automotive ECU codebase</p>
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-4xl font-bold text-blue-400">{value}</p>
            <p className="mt-1 text-sm text-slate-300">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
