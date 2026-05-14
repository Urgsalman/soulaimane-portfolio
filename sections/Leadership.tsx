"use client";

import { motion } from "framer-motion";

import {
  Users,
  Megaphone,
  Briefcase,
  Sparkles,
  Presentation,
  Network,
} from "lucide-react";

const roles = [
  {
    title: "Media Cell Lead",

    org: "JLM ESI",

    description:
      "Led communication initiatives, visual branding and digital content strategy for student activities and events.",

    icon: <Megaphone className="w-7 h-7" />,

    skills: [
      "Branding",
      "Communication",
      "Content Strategy",
    ],
  },

  {
    title: "Project Manager",

    org: "Student Projects",

    description:
      "Managed collaborative technical projects, team coordination and agile workflows across multidisciplinary teams.",

    icon: <Briefcase className="w-7 h-7" />,

    skills: [
      "Leadership",
      "Agile",
      "Team Coordination",
    ],
  },

  {
    title: "Community & Branding",

    org: "Tech Events",

    description:
      "Organized technical events, partnerships and community engagement initiatives around innovation and technology.",

    icon: <Users className="w-7 h-7" />,

    skills: [
      "Community",
      "Events",
      "Networking",
    ],
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="
        relative
        py-36
        overflow-hidden
      "
    >

      {/* BACKGROUND LIGHT */}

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
              Leadership & Collaboration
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
            Leadership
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
            Building communities, managing teams and driving impactful
            technical initiatives through collaboration and leadership.
          </p>

        </motion.div>

        {/* GRID */}

        <div className="grid lg:grid-cols-3 gap-8">

          {roles.map((role, index) => (

            <motion.div
              key={role.title}

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}

              viewport={{ once: true }}

              whileHover={{
                y: -10,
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

              {/* ICON */}

              <div
                className="
                  relative z-10

                  w-16 h-16

                  rounded-2xl

                  flex items-center justify-center

                  bg-cyan-400/10
                  border border-cyan-400/20

                  text-cyan-400

                  mb-8
                "
              >
                {role.icon}
              </div>

              {/* CONTENT */}

              <div className="relative z-10">

                <h3
                  className="
                    text-3xl
                    font-bold
                    text-white

                    mb-3
                  "
                >
                  {role.title}
                </h3>

                <p
                  className="
                    text-cyan-400
                    font-medium

                    mb-6
                  "
                >
                  {role.org}
                </p>

                <p
                  className="
                    text-slate-400
                    leading-relaxed
                    text-lg

                    mb-8
                  "
                >
                  {role.description}
                </p>

                {/* SKILLS */}

                <div className="flex flex-wrap gap-3">

                  {role.skills.map((skill) => (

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

              {/* BOTTOM GLOW */}

              <div
                className="
                  absolute
                  -bottom-16
                  -right-16

                  w-36
                  h-36

                  bg-cyan-400/10

                  blur-[70px]
                  rounded-full

                  opacity-0
                  group-hover:opacity-100

                  transition duration-700
                "
              />

            </motion.div>

          ))}

        </div>

        {/* BOTTOM FEATURES */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}

          className="
            grid
            md:grid-cols-3
            gap-6

            mt-14
          "
        >

          {[
            {
              icon: <Presentation className="w-6 h-6" />,
              title: "Public Speaking",
            },

            {
              icon: <Users className="w-6 h-6" />,
              title: "Team Management",
            },

            {
              icon: <Network className="w-6 h-6" />,
              title: "Community Building",
            },
          ].map((item) => (

            <div
              key={item.title}

              className="
                flex items-center gap-4

                rounded-2xl

                border border-white/10

                bg-white/[0.03]

                backdrop-blur-xl

                p-6

                hover:border-cyan-400/20
                hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]

                transition-all duration-300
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

            </div>

          ))}

        </motion.div>

      </div>
    </section>
  );
}