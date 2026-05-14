"use client";

import { motion } from "framer-motion";

import {
  Cloud,
  Database,
  BrainCircuit,
  Code2,
  Sparkles,
  Server,
} from "lucide-react";

const skills = [
  {
    title: "Cloud & DevOps",

    icon: <Cloud className="w-7 h-7" />,

    description:
      "Building scalable cloud-native infrastructures and deployment pipelines.",

    items: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD",
      "Linux",
      "Nginx",
      "AWS",
      "Oracle Cloud",
      "Git",
      "Maven",
      "Postman",
      "Grafana",
    ],
  },

  {
    title: "AI & Data Engineering",

    icon: <Database className="w-7 h-7" />,

    description:
      "Designing intelligent systems and data-driven engineering solutions.",

    items: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "Data Analysis",
      "Computer Vision",
      "DBA Oracle",
      "SQL",
      "Data Pipelines",
    ],
  },

  {
    title: "Software Engineering",

    icon: <Server className="w-7 h-7" />,

    description:
      "Developing robust backend systems and scalable APIs.",

    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Express",
      "REST APIs",
      "JWT",
      "OAuth2",
      "Microservices",
    ],
  },

  {
    title: "Frontend & UI",

    icon: <Code2 className="w-7 h-7" />,

    description:
      "Creating modern, responsive and interactive user interfaces.",

    items: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "Framer Motion",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
        relative
        py-40
        overflow-hidden
      "
    >

      {/* BACKGROUND */}

      <div
        className="
          absolute
          inset-0

          bg-gradient-to-b
          from-transparent
          via-cyan-500/[0.03]
          to-transparent
        "
      />

      {/* GLOW */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2

          w-[900px]
          h-[900px]

          bg-cyan-500/5

          blur-[160px]

          rounded-full
        "
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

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
              Engineering Stack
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
            Skills &
            <span
              className="
                bg-gradient-to-r
                from-cyan-300
                to-cyan-500

                bg-clip-text
                text-transparent
              "
            >
              {" "}Technologies
            </span>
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
            Modern engineering stack focused on
            cloud computing, DevOps, AI systems
            and scalable software architectures.
          </p>

        </motion.div>

        {/* GRID */}

        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.title}

              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.12,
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
                hover:shadow-[0_0_45px_rgba(34,211,238,0.15)]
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

              {/* GLOW */}

              <div
                className="
                  absolute
                  -bottom-16
                  -right-16

                  w-44
                  h-44

                  rounded-full

                  bg-cyan-400/10

                  blur-[90px]

                  opacity-0
                  group-hover:opacity-100

                  transition duration-700
                "
              />

              {/* CONTENT */}

              <div className="relative z-10">

                {/* TOP */}

                <div className="flex items-start gap-5 mb-8">

                  {/* ICON */}

                  <div
                    className="
                      w-16 h-16

                      rounded-2xl

                      flex items-center justify-center

                      bg-cyan-400/10
                      border border-cyan-400/20

                      text-cyan-400

                      shrink-0
                    "
                  >
                    {skill.icon}
                  </div>

                  {/* TITLE */}

                  <div>

                    <h3
                      className="
                        text-3xl
                        font-bold
                        text-white

                        mb-3
                      "
                    >
                      {skill.title}
                    </h3>

                    <p
                      className="
                        text-slate-400
                        leading-relaxed
                      "
                    >
                      {skill.description}
                    </p>

                  </div>

                </div>

                {/* TECH STACK */}

                <div className="flex flex-wrap gap-3">

                  {skill.items.map((item) => (

                    <span
                      key={item}

                      className="
                        px-4 py-2

                        rounded-full

                        text-sm
                        font-medium

                        bg-cyan-400/10

                        border border-cyan-400/20

                        text-cyan-300

                        transition-all duration-300

                        hover:bg-cyan-400/20
                        hover:scale-105
                      "
                    >
                      {item}
                    </span>

                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* EXTRA BLOCK */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}

          className="
            mt-14

            rounded-[32px]

            border border-white/10

            bg-white/[0.03]

            backdrop-blur-xl

            p-8 md:p-10
          "
        >

          <div
            className="
              flex
              flex-col lg:flex-row

              items-center
              justify-between

              gap-8
            "
          >

            <div className="flex items-center gap-5">

              <div
                className="
                  w-16 h-16

                  rounded-2xl

                  flex items-center justify-center

                  bg-cyan-400/10
                  border border-cyan-400/20

                  text-cyan-400
                "
              >
                <BrainCircuit className="w-8 h-8" />
              </div>

              <div>

                <h3 className="text-2xl font-bold text-white mb-2">
                  Continuous Learning
                </h3>

                <p className="text-slate-400 leading-relaxed">
                  Constantly improving my skills across
                  AI, cloud computing, DevOps and data engineering.
                </p>

              </div>

            </div>

            <div
              className="
                px-6 py-4

                rounded-2xl

                border border-cyan-400/20

                bg-cyan-400/10

                text-cyan-300

                font-semibold
              "
            >
              Always Exploring New Technologies 🚀
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}