"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="
        fixed top-6 left-0 right-0
        z-50
      "
    >
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
            h-[78px]

            rounded-2xl

            border border-white/10

            bg-[#020617]/70

            backdrop-blur-2xl

            shadow-[0_0_40px_rgba(0,0,0,0.35)]

            px-8

            flex items-center justify-between
          "
        >

          {/* LOGO */}

          <Link href="#about">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="
                text-4xl
                font-black
                tracking-tight

                bg-gradient-to-r
                from-cyan-300
                to-cyan-500

                bg-clip-text
                text-transparent

                cursor-pointer
              "
            >
              CS
            </motion.div>
          </Link>

          {/* LINKS */}

          <nav className="hidden lg:flex items-center gap-10">

            {links.map((link) => (

              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ y: -2 }}
                className="
                  text-sm

                  text-white/60

                  hover:text-cyan-300

                  transition-all duration-300
                "
              >
                {link.name}
              </motion.a>

            ))}

          </nav>

          {/* BUTTONS */}

          <div className="hidden lg:flex items-center gap-4">

            {/* Resume */}

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/resume.pdf"
              target="_blank"
              className="
                flex items-center gap-2

                px-5 py-3

                rounded-xl

                border border-white/10

                bg-white/[0.03]

                text-white/80

                hover:border-cyan-400/30
                hover:text-cyan-300

                transition-all duration-300
              "
            >
              <Download size={16} />
              Resume
            </motion.a>

            {/* CONTACT */}

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="
                px-6 py-3

                rounded-xl

                bg-cyan-400

                text-black
                font-semibold

                shadow-[0_0_25px_rgba(34,211,238,0.35)]

                hover:shadow-[0_0_45px_rgba(34,211,238,0.55)]

                transition-all duration-300
              "
            >
              Get In Touch
            </motion.a>

          </div>

        </div>

      </div>
    </motion.header>
  );
}