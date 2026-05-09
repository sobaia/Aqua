import { motion } from 'framer-motion';

const strengths = ['Responsive web apps', 'Interactive 3D scenes', 'Clean UI systems', 'Visual storytelling'];

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/10 bg-aqua-deep" aria-labelledby="about-title">
      <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-kicker">About</p>
          <h2 id="about-title" className="section-title">
            Building polished interfaces with depth, atmosphere, and purpose.
          </h2>
          <p className="section-copy">
            This portfolio is a foundation for presenting web development work, 3D models, experiments, and case studies in one cohesive visual system. Replace this copy with your story, tools, and creative focus.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
              <p className="text-base font-medium text-white">{item}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Add a short proof point, toolset, or project outcome here.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
