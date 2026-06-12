// Footer.tsx
import { Github, Linkedin, Mail, Terminal, Heart } from "lucide-react";

const footerLinks = [
  { label: "Work",    href: "#work" },
  { label: "About",   href: "#about" },
  { label: "Skills",  href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Github,   label: "GitHub",   href: "https://github.com/FELIX-NJUGUNA" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail,     label: "Email",    href: "mailto:felixnjuguna443@gmail.com" },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container px-4 md:px-6 py-10">

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8">

          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-blue-400" />
            <span className="font-mono font-semibold text-sm text-white">
              felix<span className="text-blue-400">.</span>dev
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-xs text-slate-500 hover:text-blue-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-slate-500 hover:text-blue-400 transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} Felix Njuguna Kimani 🇰🇪
          </p>
          
        </div>
      </div>
    </footer>
  );
}