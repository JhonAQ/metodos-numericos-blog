import Link from "next/link";
import { Container } from "./Container";
import { Calculator, Search, Github } from "lucide-react";

export function Header() {
  return (
    <header className="py-6 bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b border-white/10">
      <Container>
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                <Calculator className="w-8 h-8 text-primary" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Métodos Numéricos
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <Link href="/" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <Link
              href="/about"
              className="hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link href="/tags" className="hover:text-primary transition-colors">
              Tags
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:bg-white/5 rounded-md transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-white/5 rounded-md transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
