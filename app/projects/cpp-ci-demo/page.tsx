"use client";
import Link from "next/link";
import { SiCplusplus, SiPython, SiCmake, SiDocker, SiGithubactions } from "react-icons/si";
import { FaGithub } from "react-icons/fa6";
import { FileCode, Wand2, Hammer, FlaskConical, FileCheck2 } from "lucide-react";
import FloatingTechIcons from "../../components/FloatingTechIcons";
import FlowDiagram from "../../components/FlowDiagram";
import { CPP_CI_DEMO_REPO } from "../../lib/links";

const solution = [
  "A Python generator parses the C++ header, finds each function signature, and writes a GoogleTest file from a table of expected values and exception cases. Functions without defined cases get a placeholder test.",
  "A Python reporter turns JUnit XML results into an HTML report and a JSON summary.",
  "The generator and reporter have their own pytest suite.",
  "A multi-stage Dockerfile separates the build, coverage, and minimal runtime images.",
];

const pipeline = [
  "Generate tests, build with CMake and Ninja, run them, and publish the report",
  "Measure code coverage with gcovr",
  "Build and test on Ubuntu, macOS, and Windows",
  "Build the Docker image and push it to GitHub Container Registry",
  "Package a Linux binary with checksums for tagged releases",
];

export default function CppCiDemoPage() {
  return (
    <main>
      <div className="relative overflow-hidden bg-slate-950 px-8 py-16 text-white">
        <FloatingTechIcons icons={[SiCplusplus, SiPython, SiCmake, SiDocker, SiGithubactions]} />
        <div className="relative z-10 mx-auto max-w-3xl">
          <Link href="/projects" className="text-sm text-blue-400 hover:underline">← Back to Projects</Link>
          <h1 className="mt-4 text-4xl font-bold">C++ CI/CD Demo with Python Test Generation</h1>
          <div className="mt-8">
            <FlowDiagram stages={[{ label: "Header", Icon: FileCode }, { label: "Generate", Icon: Wand2 }, { label: "Build", Icon: Hammer }, { label: "Test", Icon: FlaskConical }, { label: "Report", Icon: FileCheck2 }]} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-8 py-16">
        <section>
          <h2 className="text-xl font-semibold">Problem</h2>
          <p className="mt-2 text-gray-600">Unit tests, coverage, packaging, and releases for a C++ project are often handled by separate manual steps that are easy to skip.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Objective</h2>
          <p className="mt-2 text-gray-600">Show the whole path from a C++ header to tested, packaged software in one small public repository, using a calculator library as the example.</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Solution</h2>
          <ul className="mt-2 flex flex-col gap-2 text-sm text-gray-600">
            {solution.map((text) => (
              <li key={text} className="flex gap-2"><span className="text-blue-500">▸</span><span>{text}</span></li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Pipeline Design</h2>
          <p className="mt-2 text-gray-600">The GitHub Actions workflow defines five jobs:</p>
          <ol className="mt-2 flex list-decimal flex-col gap-2 pl-5 text-sm text-gray-600">
            {pipeline.map((text) => (<li key={text}>{text}</li>))}
          </ol>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Technologies</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {["C++17", "Python", "CMake", "Ninja", "GoogleTest", "pytest", "gcovr", "Docker", "GitHub Actions"].map((tech) => (
              <span key={tech} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">{tech}</span>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <a href={CPP_CI_DEMO_REPO} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <FaGithub aria-hidden="true" /> View code on GitHub
          </a>
        </section>
      </div>
    </main>
  );
}
