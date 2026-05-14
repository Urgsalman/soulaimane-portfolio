"use client";

import { motion } from "framer-motion";

import {
  GraduationCap,
  Calendar,
  BrainCircuit,
  Database,
  Sigma,
  Sparkles,
} from "lucide-react";

const education = [
  {
    title: "Digital Information Engineering",

    school: "Ecole des Sciences de l'Information (ESI) Rabat",

    year: "2024 - Present",

    description:
      "Focused on data engineering, cloud computing, distributed systems, DevOps and AI-driven applications.",

    icon: <Database className="w-7 h-7" />,

    skills: [
      "Data Engineering",
      "Cloud",
      "DevOps",
      "AI",
    ],
  },

  {
    title: "CPGE PSI",

    school: "Lycée Moulay Youssef Rabat",

    year: "2022 - 2024",

    description:
      "Advanced scientific preparatory classes with strong foundations in mathematics, physics and engineering sciences.",

    icon: <BrainCircuit className="w-7 h-7" />,

    skills: [
      "Mathematics",
      "Physics",
      "Problem Solving",
    ],
  },

  {
    title: "Mathematics B Baccalaureate",

    school: "Lycée Moulay Youssef Rabat",

    year: "2021 - 2022",

    description:
      "Scientific track centered around advanced mathematics, analytical thinking and logical reasoning.",

    icon: <Sigma className="w-7 h-7" />,

    skills: [
      "Mathematics",
      "Logic",
      "Analytics",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="
        relative
        py-36
        overflow-hidden
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2

          w-[700px]
          h-[700px]

          bg-cyan-500/5
          blur-[140px]
          rounded-full
        "
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >

          {/* BADGE */}

          <div
            className="
              inline-flex
              items-center
              gap-3

              px-5 py-2

              rounded-full

              border border-cyan-400/20

              bg-cyan-400/10

              text-cyan-300

              mb-6
            "
          >

            <Sparkles className="w-4 h-4" />

            <span className="text-sm font-medium">
              Academic Journey
            </span>

          </div>

          {/* TITLE */}

          <h2
            className="
              text-6xl
              md:text-7xl

              font-black

              text-white

              mb-6
            "
          >
            Education
          </h2>

          {/* SUBTITLE */}

          <p
            className="
              text-slate-400
              text-xl

              max-w-3xl
              mx-auto

              leading-relaxed
            "
          >
            Building strong foundations in engineering,
            mathematics, cloud technologies and artificial intelligence.
          </p>

        </motion.div>

        {/* TIMELINE */}

        <div className="relative">

          {/* VERTICAL LINE */}

          <div
            className="
              absolute
              left-6
              top-0
              bottom-0

              w-[2px]

              bg-gradient-to-b
              from-cyan-400/40
              via-cyan-400/10
              to-transparent

              hidden md:block
            "
          />

          <div className="space-y-10">

            {education.map((item, index) => (

              <motion.div
                key={item.title}

                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}

                transition={{
                  delay: index * 0.12,
                  duration: 0.5,
                }}

                viewport={{ once: true }}

                whileHover={{
                  y: -8,
                  scale: 1.01,
                }}

                className="
                  group
                  relative

                  overflow-hidden

                  rounded-[32px]

                  border border-white/10

                  bg-white/[0.03]

                  backdrop-blur-xl

                  p-8 md:p-10

                  transition-all duration-500

                  hover:border-cyan-400/20
                  hover:shadow-[0_0_50px_rgba(34,211,238,0.15)]
                "
              >

                {/* HOVER LIGHT */}

                <div
                  className="
                    absolute inset-0

                    opacity-0
                    group-hover:opacity-100

                    transition duration-500

                    bg-cyan-400/5
                  "
                />

                <div
                  className="
                    relative z-10

                    flex
                    flex-col
                    lg:flex-row

                    lg:items-start
                    lg:justify-between

                    gap-8
                  "
                >

                  {/* LEFT SIDE */}

                  <div className="flex gap-6">

                    {/* ICON */}

                    <div
                      className="
                        hidden md:flex

                        w-16 h-16

                        rounded-2xl

                        items-center justify-center

                        bg-cyan-400/10
                        border border-cyan-400/20

                        text-cyan-400

                        shrink-0
                      "
                    >
                      {item.icon}
                    </div>

                    {/* CONTENT */}

                    <div>

                      <h3
                        className="
                          text-3xl
                          font-bold
                          text-white

                          mb-3
                        "
                      >
                        {item.title}
                      </h3>

                      <div
                        className="
                          flex items-center gap-2

                          text-cyan-400

                          mb-5
                        "
                      >

                        <GraduationCap className="w-4 h-4" />

                        <p className="font-medium">
                          {item.school}
                        </p>

                      </div>

                      <p
                        className="
                          text-slate-400
                          leading-relaxed
                          text-lg

                          max-w-2xl

                          mb-6
                        "
                      >
                        {item.description}
                      </p>

                      {/* SKILLS */}

                      <div className="flex flex-wrap gap-3">

                        {item.skills.map((skill) => (

                          <span
                            key={skill}
                            className="
                              px-4 py-2

                              rounded-full

                              text-sm

                              bg-cyan-400/10
                              border border-cyan-400/20

                              text-cyan-300
                            "
                          >
                            {skill}
                          </span>

                        ))}

                      </div>

                    </div>

                  </div>

                  {/* YEAR */}

                  <div
                    className="
                      flex items-center gap-3

                      h-fit

                      px-5 py-3

                      rounded-2xl

                      border border-white/10

                      bg-white/[0.03]

                      text-slate-300

                      shrink-0
                    "
                  >

                    <Calendar className="w-5 h-5 text-cyan-400" />

                    <span className="font-medium">
                      {item.year}
                    </span>

                  </div>

                </div>

                {/* GLOW */}

                <div
                  className="
                    absolute
                    -bottom-20
                    -right-20

                    w-44
                    h-44

                    bg-cyan-400/10

                    rounded-full
                    blur-[90px]

                    opacity-0
                    group-hover:opacity-100

                    transition duration-700
                  "
                />

              </motion.div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}