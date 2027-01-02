interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
}

export default function PageHeader({
  eyebrow,
  title,
  accent,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative mx-auto max-w-7xl px-5 pt-32 pb-14 sm:px-8 sm:pt-40 sm:pb-20">
      <div className="max-w-4xl">
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#8cc8ff]/25 bg-[#081238]/60 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#8cc8ff] uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8cc8ff] shadow-[0_0_10px_#8cc8ff]" />
          {eyebrow}
        </div>
        <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-6xl">
          {title}{" "}
          {accent ? (
            <span className="bg-gradient-to-r from-white via-[#8cc8ff] to-[#3b6bf5] bg-clip-text text-transparent">
              {accent}
            </span>
          ) : null}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#b8d7ff]/80 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
