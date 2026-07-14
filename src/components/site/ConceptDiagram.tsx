import type { ArticleDiagram } from '@/content/articles';

export function ConceptDiagram({ diagram }: { diagram: ArticleDiagram }) {
  return (
    <figure className="concept-diagram">
      <div role="img" aria-label={diagram.alt} className="diagram-flow">
        {diagram.steps.map((step, index) => (
          <span key={`${step}-${index}`}>
            {step}
          </span>
        ))}
      </div>
      <figcaption>
        <strong>{diagram.title}.</strong> {diagram.caption}
      </figcaption>
    </figure>
  );
}
