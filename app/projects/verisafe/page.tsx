"use client";
import Link from "next/link";
import ProjectSummary from "../../components/ProjectSummary";
import { SiC, SiCplusplus } from "react-icons/si";
import { ShieldCheck } from "lucide-react";
import FloatingTechIcons from "../../components/FloatingTechIcons";
import AnimatedCheck from "../../components/AnimatedCheck";
import ProprietaryBadge from "../../components/ProprietaryBadge";
import ShieldPulse from "../../components/ShieldPulse";

export default function VerisafeFrameworkPage() {
  return (
    <main>
      <div className="relative overflow-hidden bg-slate-950 px-8 py-16 text-white" style={{ backgroundImage: "linear-gradient(rgba(2,6,23,0.8), rgba(2,6,23,0.8)), url('/images/mesh-dark.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <FloatingTechIcons icons={[SiC, SiCplusplus, ShieldCheck]} />
        <div className="relative z-10 mx-auto max-w-3xl">
          <Link href="/projects" className="text-sm text-blue-400 hover:underline">← Back to Projects</Link>
          <h1 className="mt-4 text-4xl font-bold">VERISAFE — C/C++ Testing &amp; CI/CD Framework</h1>
          <div className="mt-8">
            <ShieldPulse />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-8 py-16">
        <ProjectSummary
          problem="Safety-critical C/C++ code needs validation against safety-oriented criteria such as ASIL and MC/DC, not just pass/fail."
          built="Source-code analysis, AI-assisted unit-test generation, automated build and test, coverage and safety-oriented validation with reporting in CI/CD."
          result="On an NXP S32K144-based ECU codebase: 40/40 tests passing, 99.0% line and 97.4% branch coverage."
          tools={["C", "C++", "CI/CD", "ASIL", "MC/DC"]}
        />

        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-xl font-semibold">Safety-Oriented Validation <AnimatedCheck /></h2>
          <p className="mt-2 text-sm text-gray-600">ASIL-based and MC/DC-oriented coverage validation for higher safety levels, with automated test/compliance reporting.</p>
        </section>

        <section className="mt-8 flex flex-wrap items-center gap-3">
          <ProprietaryBadge />
        </section>
      </div>
    </main>
  );
}