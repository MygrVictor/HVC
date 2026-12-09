import RiseText from "./RiseText";

/** En-tête des pages intérieures : un titre, une phrase d'appui, rien d'autre. */
export default function PageHero({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  const cls =
    "max-w-5xl font-display text-[clamp(3rem,8.5vw,7rem)] leading-[0.95]";
  return (
    <section className="bg-soft pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {typeof title === "string" ? (
          <RiseText as="h1" text={title} className={cls} immediate />
        ) : (
          <h1 className={cls}>{title}</h1>
        )}
        {kicker && <p className="mt-6 text-xl text-muted">{kicker}</p>}
        {children}
      </div>
    </section>
  );
}
