import VizFrame from "@/components/viz/VizFrame";

export default function ConceptLadderViz({
  title,
  description,
  steps,
  note = "앞 칸의 내용을 설명할 수 있으면 다음 칸으로 넘어간다.",
}: {
  title: string;
  description: string;
  steps: readonly { label: string; detail: string }[];
  note?: string;
}) {
  return (
    <VizFrame
      eyebrow="Concept composition map"
      title={title}
      description={description}
      note={note}
    >
      <div
        data-viz-canvas
        role="img"
        aria-label={`${title} 개념 조합 지도`}
        className="grid min-w-0 gap-3 md:grid-flow-col md:auto-cols-fr"
      >
        {steps.map((step, index) => (
          <div
            key={step.label}
            className="relative min-w-0 border border-border bg-background px-4 py-5"
          >
            <p className="text-xs font-black text-primary">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 text-sm font-black leading-5">{step.label}</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {step.detail}
            </p>
            {index < steps.length - 1 ? (
              <span
                aria-hidden
                className="absolute -bottom-3 left-1/2 text-primary md:-right-3 md:bottom-auto md:left-auto md:top-1/2"
              >
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
