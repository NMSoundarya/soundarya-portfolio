import FadeIn from "./FadeIn";

type Props = { problem: string; built: string; result: string; tools: string[] };

export default function ProjectSummary({ problem, built, result, tools }: Props) {
  const rows = [["Problem", problem], ["What was built", built], ["Result", result], ["Tools", tools.join(" · ")]];
  return (
    <div className="mb-10 grid gap-4">
      {rows.map(([title, text]) => (
        <FadeIn key={title}>
          <section className="rounded-xl border border-slate-500/30 bg-slate-500/10 p-6">
            <h2 className="mb-2 text-xl font-semibold text-blue-500">{title}</h2>
            <p>{text}</p>
          </section>
        </FadeIn>
      ))}
    </div>
  );
}
