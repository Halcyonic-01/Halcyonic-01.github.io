import { Reveal } from "./Reveal";

type Props = { eyebrow: string; title: string; description?: string };

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <Reveal className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="section-mark" aria-hidden />
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}
