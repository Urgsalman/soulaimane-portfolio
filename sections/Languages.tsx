"use client";

import { motion } from "framer-motion";

import {
  Languages as LanguagesIcon,
  Globe,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const languages = [
  {
    name: "Arabic",

    level: "Native",

    description:
      "Native communication and professional fluency.",

    icon: "🇲🇦",

    progress: "100%",
  },

  {
    name: "French",

    level: "Bilingual",

    description:
      "Academic, technical and professional proficiency.",

    icon: "🇫🇷",

    progress: "92%",
  },

  {
  name: "English",

  level: "Good",

  description:
    "Comfortable with technical discussions, documentation and international collaboration.",

  icon: "🇬🇧",

  progress: "78%",
},
];

export default function Languages() {
  return (
    <section
      id="languages"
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

            <LanguagesIcon className="w-4 h-4" />

            <span className="text-sm font-medium">
              Global Communication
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
            Languages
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
            Communicating across multicultural environments
            with strong academic and professional fluency.
          </p>

        </motion.div>

        {/* GRID */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {languages.map((lang, index) => (

            <motion.div
              key={lang.name}

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                delay: index * 0.12,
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
                hover:shadow-[0_0_45px_rgba(34,211,238,0.18)]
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

              {/* TOP */}

              <div
                className="
                  relative z-10

                  flex items-start justify-between

                  mb-8
                "
              >

                {/* ICON */}

                <div
                  className="
                    w-16 h-16

                    rounded-2xl

                    flex items-center justify-center

                    text-3xl

                    bg-cyan-400/10
                    border border-cyan-400/20
                  "
                >
                  {lang.icon}
                </div>

                {/* LEVEL */}

                <div
                  className="
                    px-4 py-2

                    rounded-full

                    border border-cyan-400/20

                    bg-cyan-400/10

                    text-cyan-300
                    text-sm
                    font-medium
                  "
                >
                  {lang.level}
                </div>

              </div>

              {/* CONTENT */}

              <div className="relative z-10">

                <h3
                  className="
                    text-3xl
                    font-bold
                    text-white

                    mb-4
                  "
                >
                  {lang.name}
                </h3>

                <p
                  className="
                    text-slate-400
                    leading-relaxed

                    mb-8
                  "
                >
                  {lang.description}
                </p>

                {/* PROGRESS */}

                <div className="mb-3 flex items-center justify-between">

                  <div className="flex items-center gap-2 text-slate-300">

                    <Globe className="w-4 h-4 text-cyan-400" />

                    <span className="text-sm">
                      Proficiency
                    </span>

                  </div>

                  <span className="text-cyan-300 text-sm font-semibold">
                    {lang.progress}
                  </span>

                </div>

                {/* BAR */}

                <div
                  className="
                    h-2

                    rounded-full

                    bg-white/5

                    overflow-hidden
                  "
                >

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: lang.progress }}
                    transition={{
                      duration: 1,
                      delay: index * 0.2,
                    }}
                    viewport={{ once: true }}
                    className="
                      h-full

                      rounded-full

                      bg-gradient-to-r
                      from-cyan-300
                      to-cyan-500
                    "
                  />

                </div>

              </div>

              {/* FLOATING GLOW */}

              <div
                className="
                  absolute
                  -bottom-16
                  -right-16

                  w-40
                  h-40

                  rounded-full

                  bg-cyan-400/10

                  blur-[90px]

                  opacity-0
                  group-hover:opacity-100

                  transition duration-700
                "
              />

            </motion.div>

          ))}

        </div>

        {/* EXTRA INFO */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="
            mt-16

            rounded-[32px]

            border border-white/10

            bg-white/[0.03]

            backdrop-blur-xl

            p-8
          "
        >

          <div
            className="
              flex
              flex-col md:flex-row

              items-center
              justify-between

              gap-6
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-14 h-14

                  rounded-2xl

                  flex items-center justify-center

                  bg-cyan-400/10
                  border border-cyan-400/20

                  text-cyan-400
                "
              >
                <MessageCircle className="w-7 h-7" />
              </div>

              <div>

                <h3 className="text-xl font-bold text-white mb-1">
                  International Communication
                </h3>

                <p className="text-slate-400">
                  Comfortable collaborating in multicultural
                  engineering and tech environments.
                </p>

              </div>

            </div>

            <div
              className="
                flex items-center gap-2

                px-5 py-3

                rounded-2xl

                border border-cyan-400/20

                bg-cyan-400/10

                text-cyan-300
              "
            >

              <Sparkles className="w-4 h-4" />

              <span className="font-medium">
                Continuous Learning Mindset
              </span>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}