"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
  id="about"
  className="
    relative
    min-h-screen
    overflow-hidden
    pt-24
    lg:pt-28
  "
>


      {/* BACKGROUND LIGHT */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center min-h-[85vh]">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl">

              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

              <span className="text-sm text-slate-300">
                Available for Summer 2026 internships
              </span>

            </div>

            <p
  className="
    text-slate-400
    text-xl
    leading-relaxed

    max-w-2xl

    mb-10
  "
>
AI • Cloud • Data Engineering Student
Building scalable intelligent systems.
</p>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.95] mb-8">

              <span className="text-white">
                Cherif Haouate
              </span>

              <br />

              <span className="bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
                Soulaimane
              </span>

            </h1>

            <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mb-10">
              Engineering student specialized in backend systems,
              cloud-native architectures and AI-powered applications.
            </p>

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-5 mb-12">

  <a
    href="#projects"
    className="
      px-8 py-4 rounded-2xl
      bg-cyan-400
      text-black
      font-semibold

      hover:scale-105
      hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]

      transition-all duration-300
    "
  >
    Explore Projects
  </a>

  <a
    href="/resume.pdf"
    target="_blank"
    className="
      px-8 py-4 rounded-2xl

      border border-white/10

      bg-white/[0.03]

      hover:bg-white/[0.06]
      hover:border-cyan-400/30

      transition-all duration-300
    "
  >
    Download Resume
  </a>

</div>

            {/* STATS */}

            <div className="flex flex-wrap gap-10">

              <div>
                <h3 className="text-3xl font-bold text-white">
                  5+
                </h3>

                <p className="text-slate-500">
                  Projects Built
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  AI
                </h3>

                <p className="text-slate-500">
                  Cloud & Backend
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  2026
                </h3>

                <p className="text-slate-500">
                  Internship Target
                </p>
              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{ duration: 1 }}
            className="relative flex justify-center"
          >

            {/* GLOW */}

            <div className="absolute w-[450px] h-[450px] bg-cyan-400/20 rounded-full blur-[120px]" />

            {/* CARD */}

            <div className="relative p-[1px] rounded-[40px] bg-gradient-to-b from-cyan-400/30 to-white/5">

              <div className="w-[420px] h-[520px] rounded-[40px] overflow-hidden bg-[#0b1120] backdrop-blur-xl border border-white/10">

                <img
                  src="/profile.jpeg"
                  alt="profile"
                  className="w-full h-full object-cover"
                />

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}