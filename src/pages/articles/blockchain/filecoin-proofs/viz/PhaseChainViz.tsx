import SceneShell from "./SceneShell";

/**
 * 본문 대응: ModernArticle.tsx #phase-envelope — J_i = H(P‖J_{i-1}‖H(I_i)‖H(O_i)‖H(C_i)‖v).
 * 장면: 정상 연결 → 다른 sector의 PC1을 PC2에 넣기 → 오래된 parameter cache로 proof 만들기 → digest의 한계.
 * sector A·B, cache manifest "승인됨·오래됨"은 설명용 이름(가정).
 */
type Status = "ok" | "bad" | "off";
interface Card {
  p: string;
  up: string;
  cache: string;
  j: string;
  status: Status;
}

const PHASES = ["PC1", "PC2", "C1", "C2"] as const;

const ok = (p: string, up: string, j: string): Card => ({ p, up, cache: "승인됨", j, status: "ok" });

const SCENES = [
  {
    label: "정상 연결",
    summary: "J₁ → J₂ → J₃ → J₄",
    note: "실링의 각 단계마다 설정 P(증명 종류·섹터·매개변수), 직전 단계의 식별값 Jᵢ₋₁, 입력과 출력, 캐시 목록의 요약값과 실행 파일 버전을 함께 해시해 Jᵢ를 만든다. 캐시 목록에는 파일 이름과 크기, 내용을 해시한 짧은 값이 있다. J₄까지 이어 보면 J₁부터의 작업을 추적할 수 있다.",
    cards: [ok("섹터 A", "—", "J₁"), ok("섹터 A", "J₁", "J₂"), ok("섹터 A", "J₂", "J₃"), ok("섹터 A", "J₃", "J₄")],
  },
  {
    label: "다른 섹터의 PC1",
    summary: "PC2는 섹터 A · J₁은 섹터 B",
    note: "섹터 A의 PC2에 섹터 B에서 만든 PC1 레이블을 넣었다. 자료형 이름은 맞지만 PC2의 설정 P에 적힌 섹터와 J₁의 섹터가 다르다. 이 경우 PC2 기록은 만들지 않는다.",
    cards: [
      { p: "섹터 B", up: "—", cache: "승인됨", j: "J₁(B)", status: "ok" },
      { p: "섹터 A", up: "J₁(B) ✕", cache: "승인됨", j: "만들지 않음", status: "bad" },
      { p: "섹터 A", up: "—", cache: "—", j: "—", status: "off" },
      { p: "섹터 A", up: "—", cache: "—", j: "—", status: "off" },
    ],
  },
  {
    label: "오래된 매개변수 캐시",
    summary: "출력이 같아 보여도 J₄ ≠ 기대한 J₄",
    note: "오래된 매개변수 캐시로 증명 바이트를 만들면 출력이 같아 보여도 캐시 목록의 요약값 H(C)가 다르다. J₄도 달라지므로 별개 작업으로 구분한다.",
    cards: [
      ok("섹터 A", "—", "J₁"),
      ok("섹터 A", "J₁", "J₂"),
      ok("섹터 A", "J₂", "J₃"),
      { p: "섹터 A", up: "J₃", cache: "오래됨", j: "J₄′ ≠ J₄", status: "bad" },
    ],
  },
  {
    label: "요약값으로 알 수 있는 범위",
    summary: "J₄ 일치 ≠ 증명 검증 완료",
    note: "J₄가 예상과 일치하면 같은 입력과 출력, 캐시를 썼다는 기록을 확인한 셈이다. 캐시가 작업에 적합했는지 따져 보고 다음 절의 검증기로 증명도 검사해야 한다.",
    cards: [ok("섹터 A", "—", "J₁"), ok("섹터 A", "J₁", "J₂"), ok("섹터 A", "J₂", "J₃"), ok("섹터 A", "J₃", "J₄ ✓")],
  },
] as const;

const STATUS_CLASS: Record<Status, string> = {
  ok: "border-border bg-background",
  bad: "border-red-600 bg-red-50 dark:bg-red-950/30",
  off: "border-dashed border-border/60 text-muted-foreground/60",
};

function Field({ name, value, warn }: { name: string; value: string; warn: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-t border-border/60 py-1">
      <span className="shrink-0 text-[11px] text-muted-foreground">{name}</span>
      <span className={`min-w-0 break-keep text-right font-mono text-xs ${warn ? "font-bold text-red-700 dark:text-red-400" : ""}`}>{value}</span>
    </div>
  );
}

export default function PhaseChainViz() {
  return (
    <SceneShell
      eyebrow="네 단계의 작업 기록"
      title="다음 단계에서 앞 단계의 식별값을 확인한다"
      description="PC1→PC2→C1→C2 각 칸에 작업을 구별하는 항목을 일부 적었다. 섹터 A와 B, 캐시 목록의 승인됨과 오래됨은 이 예에서 가정한 이름이다."
      ariaLabel="실링 단계에서 앞 단계의 기록을 현재 설정과 캐시 목록에 연결하는 과정"
      scenes={SCENES}
      render={(active) => {
        const cards: readonly Card[] = SCENES[active].cards;
        return (
          <div className="grid grid-cols-1 gap-2 wrap-anywhere sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, index) => (
              <div key={PHASES[index]} className={`min-w-0 rounded-lg border px-2.5 py-2 ${STATUS_CLASS[card.status]}`}>
                <div className="flex items-baseline justify-between gap-1">
                  <span className="text-sm font-bold">{PHASES[index]}</span>
                  <span className="text-[11px] text-muted-foreground">{index === 0 ? "시작" : `← ${PHASES[index - 1]}`}</span>
                </div>
                <div className="mt-1">
                  <Field name="P" value={card.p} warn={card.p === "섹터 B"} />
                  <Field name="앞 기록" value={card.up} warn={card.up.includes("✕")} />
                  <Field name="캐시 목록" value={card.cache} warn={card.cache === "오래됨"} />
                  <Field name="이 단계 J" value={card.j} warn={card.status === "bad"} />
                </div>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
