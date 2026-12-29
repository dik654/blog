import SceneShell from "./SceneShell";

/**
 * 본문 대응: #need — 개발 제한·방재·보험·경보가 각각 어느 칸을 바꾸는가.
 * 네 칸: 그곳의 자산 × 손상 비율 = 직접 자산 손실 → 나누기, 그리고 식 밖의 인명 보호.
 * 조치의 효과는 금액으로 정하지 않고 본문의 "수 있다"를 유지한다.
 */
const SLOTS = [
  { key: "asset", name: "그곳의 자산", value: "300 (가정)", op: "" },
  { key: "rate", name: "손상 비율", value: "20% (가정)", op: "×" },
  { key: "loss", name: "직접 자산 손실", value: "60 (가정)", op: "=" },
  { key: "share", name: "사고 뒤 돈 나누기", value: "다른 지급자와", op: "→" },
] as const;

type SlotKey = (typeof SLOTS)[number]["key"] | "life";

const SCENES: readonly { label: string; summary: string; on: readonly SlotKey[]; tag: string; note: string }[] = [
  { label: "개발 제한", summary: "홍수에 노출된 자산이 달라진다", on: ["asset"], tag: "줄일 수 있음", note: "위험한 곳에 새 건물을 짓지 않으면 그곳에 놓이는 자산을 줄일 수 있다. 줄어든 자산에 손상 비율을 곱한 만큼 손실도 줄지만 조치에 든 비용과 주민이 옮겨 갈 때의 부담은 남는다." },
  { label: "배수·건물 보강", summary: "손상 비율이 달라진다", on: ["rate"], tag: "낮출 수 있음", note: "배수를 개선하고 건물을 보강하면 같은 홍수에도 손상되는 비율을 낮출 수 있다. 자산은 그 자리에 그대로 있고 공사비도 내야 한다." },
  { label: "보험", summary: "사고 뒤에 복구 비용을 나눠 낸다", on: ["share"], tag: "바뀌는 칸", note: "보험금으로 사고 뒤의 복구 비용을 나눠 낼 수 있다. 사고 당시 건물이 손상된 비율을 직접 낮추지는 않으므로 손상 비율 칸은 그대로다." },
  { label: "경보와 대피", summary: "이 계산에 들어 있지 않은 가치", on: ["life"], tag: "식 밖", note: "경보와 대피는 생명을 지키는 데 도움이 된다. 위 네 칸에는 자산 손실과 그 부담을 나눈 결과만 들어간다. 칸의 값이 그대로여도 경보에 가치가 없다고 볼 수 없다." },
];

export default function LeverMapViz() {
  return (
    <SceneShell
      eyebrow="보호 수단의 자리"
      title="네 가지 조치는 각각 어디에 영향을 미칠까?"
      description="앞 절에서 계산한 지역 B의 손실에 사고 뒤 부담을 나누는 칸을 더했다(가정). 각 조치가 영향을 미치는 칸의 테두리를 진하게 표시했다."
      ariaLabel="개발 제한, 방재, 보험, 경보가 바꾸는 항목"
      scenes={SCENES}
      render={(active) => {
        const s = SCENES[active];
        const lit = (key: SlotKey) => s.on.includes(key);
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SLOTS.map((slot) => (
                <div key={slot.key} className={`flex min-h-[6.25rem] flex-col rounded-lg border px-2.5 py-2 ${lit(slot.key) ? "border-primary bg-primary/10" : "border-border/70"}`}>
                  <span className="text-xs leading-5 text-muted-foreground">
                    {slot.op && <span className="mr-1 font-mono font-bold">{slot.op}</span>}
                    {slot.name}
                  </span>
                  <span className={`mt-1 text-sm font-bold leading-5 ${lit(slot.key) ? "" : "text-muted-foreground"}`}>{slot.value}</span>
                  <span className={`mt-auto pt-1 text-xs font-bold leading-5 text-primary ${lit(slot.key) ? "" : "invisible"}`}>{s.tag}</span>
                </div>
              ))}
            </div>
            <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-3 rounded-lg border border-dashed px-2.5 py-2 ${lit("life") ? "border-primary bg-primary/10" : "border-border/70"}`}>
              <span className={`text-sm leading-5 ${lit("life") ? "font-bold" : "text-muted-foreground"}`}>인명 보호 · 자산 손실 계산에 안 들어감</span>
              <span className={`text-xs font-bold leading-5 text-primary ${lit("life") ? "" : "invisible"}`}>{s.tag}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
