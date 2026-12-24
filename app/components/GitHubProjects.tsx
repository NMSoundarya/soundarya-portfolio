import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { CPP_CI_DEMO_REPO, PORTFOLIO_REPO } from "../lib/links";

type GitHubProject = { title: string; description: string; tags: string[]; repo: string; caseStudy?: string };

const projects: GitHubProject[] = [
  {
    title: "C++ CI/CD Demo with Python Test Generation",
    description: "A C++17 library with a Python tool that reads its header and writes GoogleTest cases, plus a GitHub Actions workflow for build, test, coverage, Docker, and release.",
    tags: ["C++17", "Python", "CMake", "GoogleTest", "Docker"],
    repo: CPP_CI_DEMO_REPO,
    caseStudy: "/projects/cpp-ci-demo",
  },
  {
    title: "Portfolio Website",
    description: "The source of this site: project case studies, experience timeline, and animated diagrams, deployed on Netlify.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repo: PORTFOLIO_REPO,
  },
];

export default function GitHubProjects() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {projects.map((project) => (
        <article key={project.title} className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-white">
          <h3 className="mb-2 font-semibold">{project.title}</h3>
          <p className="mb-4 flex-1 text-sm text-slate-400">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">{tag}</span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-blue-400">
            {project.caseStudy && (
              <Link href={project.caseStudy} className="hover:underline">Read case study</Link>
            )}
            <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} code on GitHub`} className="inline-flex items-center gap-2 hover:underline">
              <FaGithub aria-hidden="true" /> View code
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
