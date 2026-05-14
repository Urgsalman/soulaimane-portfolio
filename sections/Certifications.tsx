"use client";

import { motion } from "framer-motion";

import {
  Award,
  Cloud,
  Server,
  Database,
  ShieldCheck,
  Boxes,
} from "lucide-react";

const certifications = [
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",

    icon: <Cloud className="w-7 h-7" />,

    items: [
      "Cloud Foundations",
      "Cloud Security Foundations",
      "Machine Learning Foundations",
    ],

    badge: "Cloud & AI",
  },

  {
    title: "OCI 2025 Associate",
    issuer: "Oracle",

    icon: <Server className="w-7 h-7" />,

    items: [
      "Oracle Cloud Infrastructure",
      "Cloud Architecture",
      "Identity & Security",
    ],

    badge: "Infrastructure",
  },

  {
    title: "Linux Foundation",
    issuer: "Linux Foundation",

    icon: <ShieldCheck className="w-7 h-7" />,

    items: [
      "Linux Administration",
      "Git & Open Source",
      "System Fundamentals",
    ],

    badge: "Systems",
  },

  {
    title: "DevOps & Kubernetes",
    issuer: "Udemy",

    icon: <Boxes className="w-7 h-7" />,

    items: [
      "Docker",
      "Kubernetes",
      "CI/CD Pipelines",
    ],

    badge: "DevOps",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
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

          w-[800px]
          h-[800px]

          bg-cyan-500/5
          blur-[150px]
          rounded-full
        "
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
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

            <Award className="w-4 h-4" />

            <span className="text-sm font-medium">
              Continuous Learning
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
            Certifications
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
            Expanding expertise across cloud computing,
            DevOps, AI systems and modern data engineering technologies.
          </p>

        </motion.div>

        {/* GRID */}

        <div className="grid md:grid-cols-2 gap-8">

          {certifications.map((cert, index) => (

            <motion.div
              key={cert.title}

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}

              viewport={{ once: true }}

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

                p-8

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

              {/* TOP */}

              <div className="
                relative z-10

                flex items-start justify-between

                mb-8
              ">

                {/* LEFT */}

                <div className="flex items-start gap-5">

                  {/* ICON */}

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
                    {cert.icon}
                  </div>

                  {/* TEXT */}

                  <div>

                    <h3
                      className="
                        text-3xl
                        font-bold
                        text-white
                        mb-2
                      "
                    >
                      {cert.title}
                    </h3>

                    <p
                      className="
                        text-cyan-400
                        font-medium
                      "
                    >
                      {cert.issuer}
                    </p>

                  </div>

                </div>

                {/* BADGE */}

                <div
                  className="
                    px-4 py-2

                    rounded-full

                    text-sm

                    bg-white/[0.03]

                    border border-white/10

                    text-slate-300
                  "
                >
                  {cert.badge}
                </div>

              </div>

              {/* CONTENT */}

              <div className="relative z-10">

                <ul className="space-y-4">

                  {cert.items.map((item) => (

                    <li
                      key={item}
                      className="
                        flex items-center gap-3

                        text-slate-300
                      "
                    >

                      <div
                        className="
                          w-2 h-2
                          rounded-full
                          bg-cyan-400
                        "
                      />

                      <span className="text-lg">
                        {item}
                      </span>

                    </li>

                  ))}

                </ul>

              </div>

              {/* BOTTOM LIGHT */}

              <div
                className="
                  absolute
                  -bottom-20
                  -right-20

                  w-40
                  h-40

                  bg-cyan-400/10

                  blur-[80px]
                  rounded-full

                  opacity-0
                  group-hover:opacity-100

                  transition duration-700
                "
              />

            </motion.div>

          ))}

        </div>

        {/* BOTTOM TECH BAR */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}

          className="
            mt-14

            rounded-[32px]

            border border-white/10

            bg-white/[0.03]

            backdrop-blur-xl

            p-8
          "
        >

          <div className="
            flex flex-wrap
            items-center
            justify-center

            gap-4
          ">

            {[
              "AWS",
              "Docker",
              "Kubernetes",
              "Linux",
              "Cloud Security",
              "CI/CD",
              "Terraform",
              "MLOps",
              "Distributed Systems",
              "AI Infrastructure",
            ].map((item) => (

              <div
                key={item}
                className="
                  px-5 py-3

                  rounded-full

                  border border-cyan-400/20

                  bg-cyan-400/10

                  text-cyan-300

                  text-sm
                  font-medium
                "
              >
                {item}
              </div>

            ))}

          </div>

        </motion.div>

      </div>
    </section>
  );
}