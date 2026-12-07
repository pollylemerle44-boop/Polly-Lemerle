import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-6 border-t border-light-on-primary/15">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-label text-xs tracking-wider uppercase">
          POLLY LEMERLE © 2026 FASHION · LUXURY · COMMUNICATION
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 font-label text-xs tracking-wider uppercase text-light-on-primary-container hover:text-light-on-primary transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
