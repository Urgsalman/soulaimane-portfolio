"use client";

import { motion } from "framer-motion";

import {
  Mail,
  Sparkles,
  Send,
  Briefcase,
  BrainCircuit,
  Cloud,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        py-40
        overflow-hidden
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute
          bottom-0
          left-1/2
          -translate-x-1/2

          w-[900px]
          h-[500px]

          bg-cyan-500/10

          blur-[160px]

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
              Open To Opportunities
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
            Let&apos;s Build
            <span
              className="
                bg-gradient-to-r
                from-cyan-300
                to-cyan-500

                bg-clip-text
                text-transparent
              "
            >
              {" "}Something Great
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
            Open to internships, engineering collaborations,
            cloud, DevOps, AI and data engineering projects.
          </p>

        </motion.div>

        {/* MAIN CARD */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div
            className="
              group
              relative

              overflow-hidden

              rounded-[40px]

              border border-white/10

              bg-white/[0.03]

              backdrop-blur-2xl

              p-10 md:p-16

              transition-all duration-500

              hover:border-cyan-400/20
              hover:shadow-[0_0_60px_rgba(34,211,238,0.12)]
            "
          >

            {/* HOVER LIGHT */}

            <div
              className="
                absolute inset-0

                opacity-0
                group-hover:opacity-100

                transition duration-700

                bg-cyan-400/5
              "
            />

            {/* FLOATING GLOW */}

            <div
              className="
                absolute
                -bottom-24
                -right-24

                w-64
                h-64

                rounded-full

                bg-cyan-400/10

                blur-[120px]

                opacity-0
                group-hover:opacity-100

                transition duration-700
              "
            />

            <div className="relative z-10">

              {/* TOP CONTENT */}

              <div className="text-center mb-14">

                <h3
                  className="
                    text-4xl
                    md:text-6xl

                    font-black

                    text-white

                    mb-8
                  "
                >
                  Ready to Collaborate?
                </h3>

                <p
                  className="
                    text-slate-400
                    text-xl

                    max-w-3xl
                    mx-auto

                    leading-relaxed
                  "
                >
                  I’m currently looking for internships and
                  opportunities in
                  <span className="text-cyan-300">
                    {" "}Data Engineering
                  </span>,
                  <span className="text-cyan-300">
                    {" "}Cloud Computing
                  </span>,
                  <span className="text-cyan-300">
                    {" "}DevOps
                  </span>
                  and
                  <span className="text-cyan-300">
                    {" "}Artificial Intelligence
                  </span>.
                </p>

              </div>

              {/* SPECIALTIES */}

              <div
                className="
                  grid
                  md:grid-cols-3

                  gap-6

                  mb-14
                "
              >

                {/* CARD 1 */}

                <div
                  className="
                    rounded-3xl

                    border border-white/10

                    bg-white/[0.03]

                    p-6

                    text-center
                  "
                >

                  <div
                    className="
                      w-14 h-14

                      mx-auto mb-5

                      rounded-2xl

                      flex items-center justify-center

                      bg-cyan-400/10

                      border border-cyan-400/20

                      text-cyan-400
                    "
                  >
                    <Cloud className="w-7 h-7" />
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">
                    Cloud & DevOps
                  </h4>

                  <p className="text-slate-400 leading-relaxed">
                    Building scalable cloud-native systems
                    and modern deployment pipelines.
                  </p>

                </div>

                {/* CARD 2 */}

                <div
                  className="
                    rounded-3xl

                    border border-white/10

                    bg-white/[0.03]

                    p-6

                    text-center
                  "
                >

                  <div
                    className="
                      w-14 h-14

                      mx-auto mb-5

                      rounded-2xl

                      flex items-center justify-center

                      bg-cyan-400/10

                      border border-cyan-400/20

                      text-cyan-400
                    "
                  >
                    <BrainCircuit className="w-7 h-7" />
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">
                    AI & ML
                  </h4>

                  <p className="text-slate-400 leading-relaxed">
                    Exploring intelligent systems,
                    machine learning and data-driven applications.
                  </p>

                </div>

                {/* CARD 3 */}

                <div
                  className="
                    rounded-3xl

                    border border-white/10

                    bg-white/[0.03]

                    p-6

                    text-center
                  "
                >

                  <div
                    className="
                      w-14 h-14

                      mx-auto mb-5

                      rounded-2xl

                      flex items-center justify-center

                      bg-cyan-400/10

                      border border-cyan-400/20

                      text-cyan-400
                    "
                  >
                    <Briefcase className="w-7 h-7" />
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">
                    Internships
                  </h4>

                  <p className="text-slate-400 leading-relaxed">
                    Looking for impactful engineering experiences
                    and collaborative tech environments.
                  </p>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex flex-wrap justify-center gap-6">

                {/* EMAIL */}

                <a
                  href="mailto:nou.soulaimane@gmail.com"
                  className="
                    group/button

                    inline-flex
                    items-center
                    gap-3

                    px-8 py-4

                    rounded-2xl

                    bg-cyan-400

                    text-black
                    font-semibold

                    hover:scale-105

                    transition-all duration-300

                    shadow-[0_0_40px_rgba(0,255,255,0.25)]
                  "
                >

                  <Send className="w-5 h-5" />

                  Send Email

                </a>

                {/* GITHUB */}

                <a
                  href="https://github.com/Urgsalman"
                  target="_blank"
                  className="
                    inline-flex
                    items-center
                    gap-3

                    px-8 py-4

                    rounded-2xl

                    border border-white/10

                    bg-white/[0.03]

                    hover:bg-white/[0.06]
                    hover:border-cyan-400/20
                    hover:scale-105

                    transition-all duration-300
                  "
                >

                  <FaGithub className="w-5 h-5" />

                  GitHub

                </a>

                {/* LINKEDIN */}

                <a
                  href="https://www.linkedin.com/in/soulaimane-cherif-haouate/"
                  target="_blank"
                  className="
                    inline-flex
                    items-center
                    gap-3

                    px-8 py-4

                    rounded-2xl

                    border border-white/10

                    bg-white/[0.03]

                    hover:bg-white/[0.06]
                    hover:border-cyan-400/20
                    hover:scale-105

                    transition-all duration-300
                  "
                >

                  <FaLinkedin className="w-5 h-5" />

                  LinkedIn

                </a>

              </div>

              {/* FOOTER */}

              <div
                className="
                  mt-14
                  pt-8

                  border-t border-white/10

                  text-center
                "
              >

                <div
                  className="
                    inline-flex
                    items-center
                    gap-3

                    text-slate-400
                  "
                >

                  <Mail className="w-5 h-5 text-cyan-400" />

                  <span>
                    nou.soulaimane@gmail.com
                  </span>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}