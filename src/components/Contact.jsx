export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 bg-aqua-ink" aria-labelledby="contact-title">
      <div className="section-shell">
        <p className="section-kicker">Contact</p>
        <h2 id="contact-title" className="section-title">
          Ready for your next collaboration, commission, or creative build.
        </h2>
        <p className="section-copy">
          Add your email, social links, resume, or contact form here. This foundation is intentionally simple so your real content can become the focus.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center justify-center rounded-full bg-cyan-200 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-aqua-ink"
          >
            hello@example.com
          </a>
          <a
            href="#home"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-200/70 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100"
          >
            Back to Top
          </a>
        </div>
      </div>
    </section>
  );
}
