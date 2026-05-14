"use client";

import { motion } from "framer-motion";

import {
  FaBriefcase,
  FaCalendarAlt,
} from "react-icons/fa";

import SectionTitle from "@/components/SectionTitle";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (

    <section
      id="experience"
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

          w-[900px]
          h-[900px]

          bg-cyan-500/5

          blur-[160px]

          rounded-full
        "
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        <SectionTitle
          title="Experience"
          subtitle="Hands-on engineering experience across cloud-native systems, microservices and scalable software architectures."
        />

        <div className="space-y-10 mt-20">

          {experiences.map((exp, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 50,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}

              viewport={{ once: true }}

              whileHover={{
                y: -6,
              }}

              className="
                group
                relative

                overflow-hidden

                rounded-[36px]

                border border-white/10

                bg-[#081121]/70

                backdrop-blur-2xl

                p-10 md:p-12

                transition-all duration-500

                hover:border-cyan-400/30
                hover:shadow-[0_0_50px_rgba(34,211,238,0.12)]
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

              <div className="relative z-10">

                {/* TOP */}

                <div
                  className="
                    flex
                    flex-col
                    lg:flex-row

                    lg:items-start
                    lg:justify-between

                    gap-8

                    mb-10
                  "
                >

                  {/* LEFT */}

                  <div className="flex gap-5">

                    {/* ICON */}

                    <div
                      className="
                        min-w-[70px]
                        h-[70px]

                        rounded-2xl

                        flex
                        items-center
                        justify-center

                        bg-cyan-400/10

                        border border-cyan-400/20

                        text-cyan-300

                        text-2xl
                      "
                    >
                      <FaBriefcase />
                    </div>

                    {/* TEXT */}

                    <div>

                      <h3
                        className="
                          text-3xl
                          md:text-4xl

                          font-black

                          text-white

                          mb-3
                        "
                      >
                        {exp.title}
                      </h3>

                      <p
                        className="
                          text-cyan-400

                          text-lg
                          font-semibold
                        "
                      >
                        {exp.company}
                      </p>

                    </div>

                  </div>

                  {/* PERIOD */}

                  <div
                    className="
                      flex
                      items-center
                      gap-3

                      h-fit

                      px-5 py-3

                      rounded-2xl

                      border border-white/10

                      bg-white/[0.03]

                      text-slate-300
                    "
                  >

                    <FaCalendarAlt className="text-cyan-400" />

                    <span className="font-medium">
                      {exp.period}
                    </span>

                  </div>

                </div>

                {/* DESCRIPTION */}

                <p
                  className="
                    text-slate-400

                    text-lg

                    leading-relaxed

                    max-w-4xl

                    mb-10
                  "
                >
                  {exp.description}
                </p>

                {/* TECH STACK */}

                <div className="flex flex-wrap gap-4">

                  {exp.stack.map((tech) => (

                    <span
                      key={tech}

                      className="
                        px-5 py-2.5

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
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}