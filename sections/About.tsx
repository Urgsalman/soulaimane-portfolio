"use client";

import { motion } from "framer-motion";

import {
  Database,
  BrainCircuit,
  Cloud,
  Workflow,
  Cpu,
  BarChart3,
} from "lucide-react";

import SectionTitle from "@/components/SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-36 px-6 overflow-hidden"
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2

          w-[750px]
          h-[750px]

          bg-cyan-500/5
          blur-[150px]
          rounded-full
        "
      />

      <div className="max-w-6xl mx-auto relative z-10">

        <SectionTitle
          title="About Me"
          subtitle="Building intelligent digital systems through AI, cloud and data engineering."
        />

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* CARD 1 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="
              group
              relative

              overflow-hidden

              rounded-[32px]

              border border-white/10

              bg-white/[0.03]

              backdrop-blur-xl

              p-10

              transition-all duration-500

              hover:border-cyan-400/20
              hover:shadow-[0_0_45px_rgba(34,211,238,0.15)]
            "
          >

            {/* HOVER GLOW */}

            <div
              className="
                absolute inset-0

                opacity-0
                group-hover:opacity-100

                transition duration-500

                bg-cyan-400/5
              "
            />

            {/* ICON */}

            <div
              className="
                relative z-10

                w-16 h-16

                rounded-2xl

                flex items-center justify-center

                bg-cyan-400/10
                border border-cyan-400/20

                mb-8
              "
            >
              <Database className="text-cyan-400 w-8 h-8" />
            </div>

            {/* CONTENT */}

            <div className="relative z-10">

              <h3
                className="
                  text-3xl
                  font-bold
                  text-white
                  mb-6
                "
              >
                My Interests
              </h3>

              <p
                className="
                  text-slate-400
                  leading-relaxed
                  text-lg
                "
              >
                I am passionate about designing intelligent digital systems
                combining data engineering, cloud infrastructure and artificial
                intelligence.

                My interests include scalable data pipelines,
                distributed systems, machine learning architectures,
                MLOps workflows, cloud-native platforms and modern AI applications.
              </p>

              {/* TAGS */}

              <div className="flex flex-wrap gap-3 mt-8">

                {[
                  "Data Engineering",
                  "Machine Learning",
                  "Cloud Computing",
                  "AI Systems",
                  "MLOps",
                  "DevOps",
                ].map((item) => (
                  <span
                    key={item}
                    className="
                      px-4 py-2

                      rounded-full

                      text-sm

                      bg-cyan-400/10
                      border border-cyan-400/20

                      text-cyan-300
                    "
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </motion.div>

          {/* CARD 2 */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="
              group
              relative

              overflow-hidden

              rounded-[32px]

              border border-white/10

              bg-white/[0.03]

              backdrop-blur-xl

              p-10

              transition-all duration-500

              hover:border-cyan-400/20
              hover:shadow-[0_0_45px_rgba(34,211,238,0.15)]
            "
          >

            {/* HOVER GLOW */}

            <div
              className="
                absolute inset-0

                opacity-0
                group-hover:opacity-100

                transition duration-500

                bg-cyan-400/5
              "
            />

            {/* ICON */}

            <div
              className="
                relative z-10

                w-16 h-16

                rounded-2xl

                flex items-center justify-center

                bg-cyan-400/10
                border border-cyan-400/20

                mb-8
              "
            >
              <BrainCircuit className="text-cyan-400 w-8 h-8" />
            </div>

            {/* CONTENT */}

            <div className="relative z-10">

              <h3
                className="
                  text-3xl
                  font-bold
                  text-white
                  mb-6
                "
              >
                Current Goal
              </h3>

              <p
                className="
                  text-slate-400
                  leading-relaxed
                  text-lg
                "
              >
                Seeking a Summer 2026 internship in data engineering,
                cloud engineering, machine learning or AI systems where
                I can contribute to impactful intelligent platforms,
                scalable architectures and real-world innovation projects.
              </p>

              {/* MINI STATS */}

              <div className="grid grid-cols-2 gap-4 mt-10">

                <div
                  className="
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.03]
                    p-5
                  "
                >
                  <h4 className="text-2xl font-bold text-white">
                    AI
                  </h4>

                  <p className="text-slate-500 text-sm mt-1">
                    Machine Learning & Intelligent Systems
                  </p>
                </div>

                <div
                  className="
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.03]
                    p-5
                  "
                >
                  <h4 className="text-2xl font-bold text-white">
                    Cloud
                  </h4>

                  <p className="text-slate-500 text-sm mt-1">
                    Scalable Infrastructure & DevOps
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

        {/* BOTTOM FEATURES */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {[
            {
              icon: <Database className="w-6 h-6" />,
              title: "Data Engineering",
            },
            {
              icon: <Cloud className="w-6 h-6" />,
              title: "Cloud & DevOps",
            },
            {
              icon: <Cpu className="w-6 h-6" />,
              title: "Artificial Intelligence",
            },
            {
              icon: <Workflow className="w-6 h-6" />,
              title: "MLOps & Pipelines",
            },
            {
              icon: <BrainCircuit className="w-6 h-6" />,
              title: "Machine Learning",
            },
            {
              icon: <BarChart3 className="w-6 h-6" />,
              title: "Analytics & Data Systems",
            },
          ].map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              className="
                group

                flex items-center gap-4

                rounded-2xl

                border border-white/10

                bg-white/[0.03]

                backdrop-blur-xl

                p-6

                transition-all duration-300

                hover:border-cyan-400/20
                hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
              "
            >

              {/* ICON */}

              <div
                className="
                  w-12 h-12

                  rounded-xl

                  flex items-center justify-center

                  bg-cyan-400/10

                  border border-cyan-400/20

                  text-cyan-400
                "
              >
                {item.icon}
              </div>

              {/* TEXT */}

              <h4
                className="
                  text-lg
                  font-semibold
                  text-white
                "
              >
                {item.title}
              </h4>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}