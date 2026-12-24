"use client";
import Link from "next/link";
import ProjectSummary from "../../components/ProjectSummary";
import { SiFastapi, SiReact, SiPostgresql, SiDocker } from "react-icons/si";
import FloatingTechIcons from "../../components/FloatingTechIcons";
import AnimatedCheck from "../../components/AnimatedCheck";
import ProprietaryBadge from "../../components/ProprietaryBadge";
import AgentNetwork from "../../components/AgentNetwork";
export default function MultiagentPage() {
  return (
    <main>
      <div className="relative overflow-hidden bg-slate-950 px-8 py-16 text-white" style={{ backgroundImage: "linear-gradient(rgba(2,6,23,0.8), rgba(2,6,23,0.8)), url('/images/mesh-dark.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <FloatingTechIcons icons={[SiFastapi, SiReact, SiPostgresql, SiDocker]} />
        <div className="relative z-10 mx-auto max-w-3xl">
          <Link href="/projects" className="text-sm text-blue-400 hover:underline">← Back to Projects</Link>
          <h1 className="mt-4 text-4xl font-bold">Multiagent Orchestration Platform</h1>
          <div className="mt-8">
            <AgentNetwork />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-8 py-16">
        <ProjectSummary
          problem="Combining several AI agents typically needs custom orchestration code for each new combination."
          built="A FastAPI + React platform, backed by PostgreSQL and Qdrant in six Docker services, where workflows are drawn as diagrams. Agents answer from user documents using hosted or local models, reachable by browser, REST, webhook or Slack."
          result="418 backend tests and 95 frontend tests."
          tools={["FastAPI", "React", "PostgreSQL", "Qdrant", "Docker"]}
        />

        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-xl font-semibold">Results <AnimatedCheck /></h2>
          <div className="mt-2 grid grid-cols-2 gap-4">
            {[{ value: "418", label: "Backend Tests" }, { value: "95", label: "Frontend Tests" }].map((stat) => (
              <div key={stat.label} className="rounded-lg border border-gray-200 p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">{stat.value}</p>
                <p className="mt-1 text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 flex flex-wrap items-center gap-3">
          <ProprietaryBadge />
        </section>
      </div>
    </main>
  );
}