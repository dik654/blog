import VizFrame from "@/components/viz/VizFrame";

const LANES = [
  {
    title: "Monolithic policy",
    flow: ["image + language", "shared representation", "action head", "robot action"],
    strength: "공동 학습으로 perception과 action을 직접 맞출 수 있다.",
    boundary: "로봇 데이터·행동 공간·closed-loop 실패가 한 모델 안에 결합된다.",
  },
  {
    title: "Hierarchical / modular",
    flow: ["VLM decision", "pixel / waypoint", "geometry + planner", "controller"],
    strength: "검증된 SLAM·solver·제어기의 좌표와 safety contract를 재사용한다.",
    boundary: "모듈 사이의 보정·지연·오차 합성을 별도로 검증해야 한다.",
  },
] as const;

export default function SystemBoundaryViz() {
  return (
    <VizFrame
      eyebrow="System boundary choice"
      title="End-to-end와 모듈식은 진화 단계가 아니라 서로 다른 실패를 소유한다"
      description="같은 지시를 두 경로로 실행해, 학습할 수 있는 범위와 deterministic 부품에 맡기는 범위를 비교한다."
      note="선택은 유행이 아니라 대상 로봇의 데이터, 행동 주파수, safety fixture와 recovery evidence로 결정한다."
    >
      <div data-viz-canvas className="grid gap-4 lg:grid-cols-2">
        {LANES.map((lane) => (
          <section key={lane.title} className="min-w-0 border border-border/70 bg-background p-4 sm:p-5">
            <h4 className="text-sm font-black text-primary">{lane.title}</h4>
            <div className="mt-4 flex min-w-0 flex-col gap-2 sm:flex-row sm:items-stretch">
              {lane.flow.map((item, index) => (
                <div key={item} className="contents">
                  <div className="flex min-w-0 flex-1 items-center justify-center border border-border/70 bg-muted/20 px-2 py-3 text-center font-mono text-[11px] leading-5">
                    {item}
                  </div>
                  {index < lane.flow.length - 1 && (
                    <span aria-hidden className="self-center text-primary">
                      <span className="sm:hidden">↓</span>
                      <span className="hidden sm:inline">→</span>
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-border/60 pt-4 text-xs leading-5">
              <p><strong>얻는 것:</strong> {lane.strength}</p>
              <p className="mt-2 text-muted-foreground"><strong>남는 경계:</strong> {lane.boundary}</p>
            </div>
          </section>
        ))}
      </div>
    </VizFrame>
  );
}
