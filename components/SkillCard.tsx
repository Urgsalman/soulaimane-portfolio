interface Props {
  title: string;
  items: string[];
}

export default function SkillCard({
  title,
  items,
}: Props) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden

        rounded-[30px]

        border border-white/10

        bg-[#07111f]/90

        backdrop-blur-xl

        p-8

        transition-all duration-500

        hover:-translate-y-2
        hover:border-cyan-400/30
        hover:shadow-[0_0_50px_rgba(34,211,238,0.10)]
      "
    >
      {/* PREMIUM GLOW */}

      <div
        className="
          absolute inset-0
          opacity-0 group-hover:opacity-100
          transition duration-700

          bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_70%)]
        "
      />

      <div className="relative z-10">

        {/* TITLE */}

        <h3
          className="
            text-2xl
            font-black
            text-white

            mb-8

            transition-all duration-300

            group-hover:text-cyan-300
          "
        >
          {title}
        </h3>

        {/* ITEMS */}

        <div className="flex flex-wrap gap-4">

          {items.map((item) => (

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

      </div>
    </div>
  );
}