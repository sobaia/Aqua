const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: '3D Work', href: '#3d-work' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-aqua-deep/70 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10"
        aria-label="Primary navigation"
      >
        <a href="#home" className="text-sm font-semibold uppercase tracking-[0.26em] text-white">
          Aqua
        </a>
        <ul className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a className="transition hover:text-cyan-200 focus:outline-none focus-visible:text-cyan-200" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full border border-cyan-200/40 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-200/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
        >
          Let's Talk
        </a>
      </nav>
    </header>
  );
}
