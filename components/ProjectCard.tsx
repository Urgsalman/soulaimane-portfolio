"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

type Props = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  tech,
  github,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{ duration: 0.35 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[30px]

        border border-white/10

        bg-[#07111f]/90

        backdrop-blur-xl

        hover:border-cyan-400/30
        hover:shadow-[0_0_60px_rgba(34,211,238,0.12)]

        transition-all duration-500
      "
    >
      {/* PREMIUM GLOW */}

      <div
        className="
          absolute inset-0
          opacity-0 group-hover:opacity-100
          transition duration-700

          bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.15),transparent_70%)]
        "
      />

      {/* IMAGE */}

      <div className="relative h-[240px] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            w-full h-full
            object-cover

            transition-all duration-700

            group-hover:scale-105
          "
        />

        {/* OVERLAY */}

        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-[#07111f]
            via-[#07111f]/30
            to-transparent
          "
        />
      </div>

      {/* CONTENT */}

      <div className="relative z-10 p-8">

        {/* TITLE */}

        <h3
          className="
            text-3xl
            font-black
            leading-tight
            text-white

            mb-5

            transition-all duration-300

            group-hover:text-cyan-300
          "
        >
          {title}
        </h3>

        {/* DESCRIPTION */}

        <p
          className="
            text-slate-400
            leading-relaxed
            mb-8
          "
        >
          {description}
        </p>

        {/* TECH STACK */}

        <div className="flex flex-wrap gap-3 mb-8">

          {tech.map((item) => (

            <div
              key={item}
              className="
                px-4 py-2
                rounded-full

                border border-cyan-400/20
                bg-cyan-400/10

                text-cyan-300
                text-sm
                font-medium

                transition-all duration-300

                hover:bg-cyan-400/20
                hover:border-cyan-300/40
              "
            >
              {item}
            </div>

          ))}

        </div>

        {/* BUTTON */}

        <a
          href={github}
          target="_blank"
          className="
            flex items-center justify-center gap-3

            w-full
            py-4

            rounded-2xl

            border border-white/10

            bg-white/[0.03]

            text-white
            font-medium

            transition-all duration-300

            hover:bg-cyan-400/10
            hover:border-cyan-400/30
          "
        >
          <FaGithub size={18} />

          Code
        </a>

      </div>
    </motion.div>
  );
}