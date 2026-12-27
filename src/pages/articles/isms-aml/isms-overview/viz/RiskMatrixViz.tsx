import SceneShell from "./SceneShell";

/**
 * 본문 대응: #asset-risk ExplainedFormula R = L × I와 "통제 후에는 잔여위험" 문단.
 * 퇴직 계정 악용 L=3, I=4 → 12. 통제 뒤 L=1로 재판정하면 1×4=4.
 * 같은 12(L=4, I=3)와 낮은 빈도·치명적 영향(L=1, I=5 → 5)은 설명용 가정.
 */
const LEVELS = [1, 2, 3, 4, 5] as const;
const IMPACT_ROWS = [5, 4, 3, 2, 1] as const;

type Mark = { l: number; i: number; tag: string; tone: "main" | "alt" | "ref" | "after" };

const SCENES = [
  {
    label: "고유위험 12",
    summary: "L 3 × I 4 = 12",
    note: "회수하지 않은 퇴직자 VPN 계정으로 고객 DB에 접속할 가능성을 3으로, 영향을 4로 평가했다. 곱한 값 12는 조직이 정한 기준에서 점검 순서를 가늠하는 데 쓴다.",
    marks: [{ l: 3, i: 4, tag: "퇴직 계정", tone: "main" }] as Mark[],
  },
  {
    label: "같은 12, 다른 뜻",
    summary: "4 × 3 = 3 × 4",
    note: "발생 가능성 4와 영향 3을 곱해도 12다. 같은 점수라도 위험이 자주 생기는지, 한 번의 피해가 큰지에 따라 대책과 수용 기준이 달라진다.",
    marks: [
      { l: 3, i: 4, tag: "퇴직 계정", tone: "main" },
      { l: 4, i: 3, tag: "다른 시나리오 (가정)", tone: "alt" },
    ] as Mark[],
  },
  {
    label: "통제 뒤 잔여위험",
    summary: "L 3 → 1, 1 × 4 = 4",
    note: "회수한 계정의 표본과 차단 시험, 로그를 근거로 발생 가능성을 1로 낮췄다고 하자. 영향 4는 그대로여서 잔여위험 점수는 4다. 근거 없이 숫자만 낮추면 이 칸으로 옮길 수 없다.",
    marks: [
      { l: 3, i: 4, tag: "통제 전", tone: "ref" },
      { l: 1, i: 4, tag: "재판정 뒤", tone: "after" },
    ] as Mark[],
  },
  {
    label: "곱셈만으로 수용하지 않음",
    summary: "1 × 5 = 5여도 따로 검토",
    note: "드물어도 피해가 치명적인 사건을 가정한다. L이 1이고 I가 5라면 점수 5는 12보다 낮다. 그래도 이 사건과 법정 필수조치, 연쇄위험은 점수만 보고 수용할 수 없다.",
    marks: [
      { l: 3, i: 4, tag: "퇴직 계정", tone: "ref" },
      { l: 1, i: 5, tag: "낮은 빈도·치명적 (가정)", tone: "alt" },
    ] as Mark[],
  },
] as const;

const TONE = {
  main: "border-2 border-primary bg-primary/[0.12] font-bold text-foreground",
  alt: "border-2 border-dashed border-amber-600 bg-amber-500/[0.08] font-semibold text-foreground",
  ref: "border-2 border-foreground/40 bg-muted/40 font-semibold text-foreground",
  after: "border-2 border-emerald-600 bg-emerald-500/[0.12] font-bold text-foreground",
} as const;

export default function RiskMatrixViz() {
  return (
    <SceneShell
      eyebrow="위험 등급표"
      title="점수가 12라면 등급표의 어느 칸일까?"
      description="가로는 발생 가능성 L, 세로는 업무 영향 I다. 각 칸의 값은 L × I다. 영향도 1~5등급으로 나눴다고 가정했다. 점선은 비교를 위해 넣은 사례다."
      ariaLabel="발생가능성과 영향 5 곱하기 5 등급표에서 위험 시나리오 위치 네 장면"
      scenes={SCENES}
      render={(active) => {
        const marks = SCENES[active].marks;
        return (
          <div className="min-w-0">
            <div className="grid min-w-0 grid-cols-[1.75rem_repeat(5,minmax(0,1fr))] gap-1">
              {IMPACT_ROWS.map((impact) => (
                <div key={impact} className="contents">
                  <span className="flex items-center justify-center font-mono text-xs text-muted-foreground">I{impact}</span>
                  {LEVELS.map((l) => {
                    const mark = marks.find((m) => m.l === l && m.i === impact);
                    return (
                      <div
                        key={l}
                        className={`flex min-h-[3.25rem] min-w-0 flex-col items-center justify-center rounded-md px-1 text-center ${
                          mark ? TONE[mark.tone] : "border border-border/70 text-muted-foreground/70"
                        }`}
                      >
                        <span className="font-mono text-sm">{l * impact}</span>
                        {mark ? <span className="text-[10px] leading-3 sm:text-[11px]">{mark.tag}</span> : null}
                      </div>
                    );
                  })}
                </div>
              ))}
              <span />
              {LEVELS.map((l) => (
                <span key={l} className="text-center font-mono text-xs text-muted-foreground">
                  L{l}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">L 발생가능성 등급 · I 업무 영향 등급 · 등급 2가 1보다 두 배 위험하다는 뜻은 아니다.</p>
          </div>
        );
      }}
    />
  );
}
