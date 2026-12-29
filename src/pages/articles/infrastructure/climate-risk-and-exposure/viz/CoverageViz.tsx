import SceneShell from "./SceneShell";

/**
 * 본문 대응: #comparison(그리고 #names의 취약성 정의) — 사례의 숫자가 정의의 어디까지 담는가.
 * 칸 크기는 양과 무관하다. 점선 칸의 크기는 본문에 없으므로 숫자를 적지 않는다.
 */
const SCENES = [
  {
    label: "노출",
    summary: "자산 300은 일부",
    outer: "노출 (UNDRR 정의)",
    inHeading: "사례의 숫자에 있음",
    inside: ["B의 자산 300 (가정)"],
    outHeading: "따로 조사할 것",
    outside: ["거주 인구", "병원 접근", "생활 기반"],
    note: "UNDRR은 위험 지역에 있는 사람과 주택, 기반 시설 등을 노출에 포함한다. 자산 300은 지역 B에 있는 위험의 일부만 보여 준다.",
  },
  {
    label: "취약성",
    summary: "손상 비율은 민감성만",
    outer: "취약성 (IPCC 용어집)",
    inHeading: "사례의 숫자에 있음",
    inside: ["민감성 → 손상 비율 10%·20% (가정)"],
    outHeading: "이 숫자에 안 들어 있음",
    outside: ["대응·적응 능력(회복 능력 포함)", "복구 기간"],
    note: "3절에서 본 손상 비율은 민감성만 단순화한 가정이다. UNDRR도 위험의 크기를 추정하려면 노출된 대상의 취약성과 역량을 노출과 함께 살펴야 한다고 설명한다.",
  },
  {
    label: "지역을 비교할 때",
    summary: "피해액만 보면 놓치는 것",
    outer: "부유한 해안 도시 대 자산가격이 낮은 농촌",
    inHeading: "피해액으로 보이는 것",
    inside: ["같은 통화가격의 손실"],
    outHeading: "가려지는 것과 함께 맞출 것",
    outside: ["인구·자산 대비 손실", "복구 기간", "생계 손실·회복 능력의 차이"],
    note: "두 지역을 피해액 순서대로 놓으면 생계 손실과 회복 능력의 차이가 잘 보이지 않는다. 나라별로 비교할 때는 통화와 가격 기준, 인구와 자산 대비 손실, 복구 기간을 맞춘다.",
  },
] as const;

export default function CoverageViz() {
  return (
    <SceneShell
      eyebrow="숫자가 담는 범위"
      title="사례의 숫자에는 노출의 일부만 담겨 있다"
      description="바깥 테두리는 살펴볼 대상의 범위다. 그중 수치에 들어간 부분은 실선으로, 나머지는 점선으로 표시했다. 칸의 크기는 양과 무관하다."
      ariaLabel="사례의 숫자가 노출과 취약성 정의에서 차지하는 범위"
      scenes={SCENES}
      render={(active) => {
        const s = SCENES[active];
        return (
            <div key={s.label} className="rounded-lg border border-border px-3 py-2.5">
              <p className="text-sm font-bold leading-6">{s.outer}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{s.inHeading}</p>
              <div className="mt-1 grid gap-1.5">
                {s.inside.map((item) => (
                  <div key={item} className="rounded-lg border border-primary bg-primary/10 px-2.5 py-2 text-sm font-bold leading-5">{item}</div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{s.outHeading}</p>
              <div className={`mt-1 grid grid-cols-1 gap-1.5 ${s.outside.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                {s.outside.map((item) => (
                  <div key={item} className="rounded-lg border border-dashed border-border px-2.5 py-2 text-sm leading-5">{item}</div>
                ))}
              </div>
            </div>
        );
      }}
    />
  );
}
