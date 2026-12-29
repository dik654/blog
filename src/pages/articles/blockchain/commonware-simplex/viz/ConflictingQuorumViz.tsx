import SimplexSceneShell from "./SimplexSceneShell";

/**
 * 본문 대응: #quorum — n=4, f=1, q=3. 크기 3인 두 signer 집합은 최소 2명이 겹치고(2q−n=2),
 * Byzantine은 최대 1명이라 교집합에 honest가 최소 1명 남는다(2−f=1).
 * Honest validator는 같은 phase의 충돌하는 표를 보내지 않는다는 글의 전제를 따른다.
 * X = 이미 notarization을 받은 digest, Y = 같은 round의 충돌 digest, B = Byzantine은 모두 설명용 가정이다.
 */
type Mark = "sign" | "refuse" | "none";

const VOTERS = [
  { name: "A", byzantine: false },
  { name: "B", byzantine: true },
  { name: "C", byzantine: false },
  { name: "D", byzantine: false },
] as const;

const SCENES = [
  {
    label: "X에 세 표",
    summary: "X: 3/3 → notarization",
    x: ["sign", "sign", "sign", "none"],
    y: ["none", "none", "none", "none"],
    note: "같은 라운드의 해시 X에 A·B·C가 지지표를 내서 지지 증서가 생겼다고 하자. 설명을 위해 세 사람 중 B를 비잔틴 검증자로 가정한다.",
  },
  {
    label: "Y에도 세 명의 서명이 필요하다",
    summary: "어떤 3명이든 A·B·C 중 2명 이상",
    x: ["sign", "sign", "sign", "none"],
    y: ["none", "none", "none", "none"],
    note: "X와 충돌하는 해시 Y에도 서로 다른 서명자 3명이 있어야 증서가 생긴다. 네 명 중 세 명을 어떻게 고르든 X에 서명한 A·B·C 가운데 최소 2명이 들어간다. 겹치는 사람은 적어도 2q − n = 6 − 4 = 2명이다.",
  },
  {
    label: "B와 D는 Y에 서명",
    summary: "Y: 2/3",
    x: ["sign", "sign", "sign", "none"],
    y: ["none", "sign", "none", "sign"],
    note: "비잔틴 검증자 B는 X와 Y 양쪽에 서명할 수 있다. 아직 이 단계에서 표를 내지 않은 D가 Y에 서명해도 두 표에 그친다.",
  },
  {
    label: "A와 C는 서명을 거절한다",
    summary: "Y는 2/3 · 증서 없음",
    x: ["sign", "sign", "sign", "none"],
    y: ["refuse", "sign", "refuse", "sign"],
    note: "세 번째 표는 A나 C가 내야 한다. 둘은 같은 단계에서 충돌하는 두 표를 내지 않는다는 규칙을 지킨다. 겹치는 2명 중 비잔틴 검증자 1명을 빼도 규칙을 지키는 1명이 남는다. 다만 이 사실만으로 원문 보관과 애플리케이션 실행까지 확인할 수는 없다.",
  },
] as const;

const MARK_TEXT: Record<Mark, string> = { sign: "서명", refuse: "거절", none: "—" };

function Cell({ mark }: { mark: Mark }) {
  const color = mark === "sign" ? "#2563eb" : mark === "refuse" ? "#dc2626" : "#94a3b8";
  return (
    <div
      className={`rounded-lg border px-1 py-2 text-center text-xs font-bold ${mark === "none" ? "border-dashed" : ""}`}
      style={{ borderColor: color, color }}
    >
      {MARK_TEXT[mark]}
    </div>
  );
}

export default function ConflictingQuorumViz() {
  return (
    <SimplexSceneShell
      eyebrow="서명자가 겹치는 이유 · n=4, f=1"
      title="두 번째 제안 Y는 세 번째 지지표를 얻지 못한다"
      description="같은 라운드에서 서로 충돌하는 두 해시 X와 Y가 각각 지지표를 모은다. X와 Y를 쓰고 B를 비잔틴 검증자로 둔 것은 설명을 위한 가정이다."
      ariaLabel="비잔틴 검증자가 한 명일 때 충돌하는 두 번째 제안이 지지표 세 장을 모으지 못하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const yCount = scene.y.filter((mark) => mark === "sign").length;
        const xCount = scene.x.filter((mark) => mark === "sign").length;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[3rem_repeat(4,minmax(0,1fr))_2.25rem] sm:grid-cols-[3.25rem_repeat(4,minmax(0,1fr))_3rem] items-center gap-1.5 sm:gap-2">
              <span />
              {VOTERS.map((voter) => (
                <div key={voter.name} className="text-center">
                  <strong className="font-mono text-sm">{voter.name}</strong>
                  <span className="block whitespace-nowrap text-[9px] leading-4 sm:text-[10px]" style={{ color: voter.byzantine ? "#d97706" : "#64748b" }}>
                    {voter.byzantine ? "Byzantine" : "honest"}
                  </span>
                </div>
              ))}
              <span className="text-center text-[10px] text-muted-foreground">표 수</span>

              <span className="text-xs font-bold">digest X</span>
              {scene.x.map((mark, index) => <Cell key={`x-${index}`} mark={mark} />)}
              <span className="text-center font-mono text-sm font-bold" style={{ color: "#2563eb" }}>{xCount}/3</span>

              <span className="text-xs font-bold">digest Y</span>
              {scene.y.map((mark, index) => <Cell key={`y-${index}`} mark={mark} />)}
              <span className="text-center font-mono text-sm font-bold" style={{ color: yCount >= 3 ? "#2563eb" : "#64748b" }}>{yCount}/3</span>
            </div>
            <div className={`mt-3 grid grid-cols-[3rem_repeat(4,minmax(0,1fr))_2.25rem] sm:grid-cols-[3.25rem_repeat(4,minmax(0,1fr))_3rem] gap-1.5 sm:gap-2 ${active === 1 ? "" : "invisible"}`} aria-hidden={active !== 1}>
              <span />
              <div className="col-span-3 rounded-lg border px-2 py-1.5 text-center text-[11px] leading-4" style={{ borderColor: "#d97706" }}>
                X에 이미 서명한 3명 · Y의 3명과 최소 2명 겹침
              </div>
              <div className="rounded-lg border border-dashed px-1 py-1.5 text-center text-[11px] leading-4" style={{ borderColor: "#94a3b8" }}>
                남은 1명
              </div>
              <span />
            </div>
          </div>
        );
      }}
    />
  );
}
