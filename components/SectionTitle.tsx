interface Props {
  title: string;
  subtitle: string;
}

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="text-center mb-20">
      <h2 className="text-5xl md:text-6xl font-black mb-6">
        {title}
      </h2>

      <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}