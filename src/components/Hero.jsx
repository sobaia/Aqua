import { motion } from 'framer-motion';
import JellyfishScene from './JellyfishScene.jsx';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-16" aria-labelledby="hero-title">
      <div className="absolute inset-0">
        <JellyfishScene />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-aqua-deep/20 via-aqua-deep/30 to-aqua-deep" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-aqua-deep to-transparent" />

      <div className="section-shell relative z-10 flex min-h-[calc(100vh-4rem)] items-center">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="section-kicker">Your Name</p>
          <h1 id="hero-title" className="mt-5 text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            Web Developer &amp; 3D Modeler
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            I craft immersive digital experiences that blend thoughtful front-end engineering with atmospheric 3D visuals.
          </p>
          <p className="mt-4 text-sm text-cyan-100/80">
            Move your cursor through the scene and click the jellyfish.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-cyan-200 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-aqua-deep"
            >
              View Projects
            </a>
            <a
              href="#3d-work"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-200/70 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100"
            >
              Explore 3D Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
