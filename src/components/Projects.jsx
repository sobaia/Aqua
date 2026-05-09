import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Immersive Portfolio',
    type: 'React / Three.js',
    copy: 'A cinematic web experience with interactive 3D visuals and motion-led storytelling.',
  },
  {
    title: 'Product Interface',
    type: 'Frontend Development',
    copy: 'A responsive app surface focused on clarity, speed, and reusable components.',
  },
  {
    title: 'Realtime Visual Study',
    type: 'Creative Coding',
    copy: 'A browser-based scene exploring light, particles, shaders, and interaction.',
  },
];

const modelWork = [
  'Character and creature modeling',
  'GLB/GLTF optimization for the web',
  'Lighting, materials, and atmospheric presentation',
];

export default function Projects() {
  return (
    <>
      <section id="projects" className="relative border-t border-white/10 bg-aqua-ink" aria-labelledby="projects-title">
        <div className="section-shell">
          <p className="section-kicker">Projects</p>
          <h2 id="projects-title" className="section-title">
            Selected work placeholders ready for your real portfolio pieces.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/20"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <p className="text-sm font-medium text-cyan-200">{project.type}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{project.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="3d-work" className="relative border-t border-white/10 bg-aqua-deep" aria-labelledby="modeling-title">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <div>
            <p className="section-kicker">3D Work</p>
            <h2 id="modeling-title" className="section-title">
              A flexible space for models, look development, and interactive showcases.
            </h2>
            <p className="section-copy">
              Use this section to feature turntables, renders, wireframes, model breakdowns, or embedded real-time scenes as your 3D portfolio grows.
            </p>
          </div>
          <div className="rounded-lg border border-cyan-200/20 bg-cyan-200/[0.05] p-6">
            <ul className="space-y-4">
              {modelWork.map((item) => (
                <li key={item} className="flex gap-3 text-slate-200">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-200 shadow-glow" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
