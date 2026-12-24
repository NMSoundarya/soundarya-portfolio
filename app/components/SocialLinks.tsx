import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { GITHUB_URL, LINKEDIN_URL } from "../lib/links";

const links = [
  { href: LINKEDIN_URL, label: "LinkedIn", Icon: FaLinkedin },
  { href: GITHUB_URL, label: "GitHub", Icon: FaGithub },
];

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-300">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 transition hover:text-blue-400">
            <Icon className="text-xl" aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
