"use client";

import { motion } from "framer-motion";

import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";

import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        relative
        py-40
        overflow-hidden
      "
    >

      {/* BACKGROUND */}

      <div
        className="
          absolute inset-0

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

          w-[1000px]
          h-[1000px]

          bg-cyan-500/5

          blur-[180px]

          rounded-full
        "
      />

      <div className="max-w-[1500px] mx-auto px-6 relative z-10">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >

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
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

            <span className="text-sm font-medium">
              Featured Engineering Work
            </span>
          </div>

          <h2
            className="
              text-6xl
              md:text-7xl

              font-black

              text-white

              mb-6
            "
          >
            Featured
            <span
              className="
                bg-gradient-to-r
                from-cyan-300
                to-cyan-500

                bg-clip-text
                text-transparent
              "
            >
              {" "}Projects
            </span>
          </h2>

          <p
            className="
              text-slate-400
              text-xl

              max-w-3xl
              mx-auto

              leading-relaxed
            "
          >
            Real-world AI, cloud, DevOps and software engineering projects
            focused on scalable systems and modern architectures.
          </p>

        </motion.div>

        {/* PROJECT GRID */}

        <div
          className="
            grid
            md:grid-cols-2
            xl:grid-cols-3

            gap-10
          "
        >

          {projects.map((project, index) => (

            <motion.div
              key={project.title}

              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}

              viewport={{ once: true }}
            >
              <ProjectCard {...project} />
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}