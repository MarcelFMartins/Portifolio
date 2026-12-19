import SplitWords from "./SplitWords";

type Props = {
  label: string;
  index?: string;
  title: string;
  intro?: string;
  id?: string;
  className?: string;
  size?: "lg" | "md";
};

export default function SectionHeading({ label, index, title, intro, id, className = "", size = "lg" }: Props) {
  return (
    <div className={className}>
      <p className="eyebrow section-label mb-6" data-reveal>
        {index && <span className="text-muted">{index}</span>}
        {label}
      </p>
      <h2 id={id} data-split className={size === "lg" ? "title-lg max-w-[18ch]" : "title-md max-w-[22ch]"}>
        <SplitWords text={title} />
      </h2>
      {intro && (
        <p data-reveal className="mt-6 max-w-[58ch] text-[1.0625rem] leading-relaxed text-fg-2">
          {intro}
        </p>
      )}
    </div>
  );
}
