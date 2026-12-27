import SceneShell from "./SceneShell";

/**
 * 본문 대응: #live-range — x=7, a=x+1=8, y=2a=16. x를 다시 안 쓰면 칸 하나를 이어 쓰고,
 * 마지막에 a+x=15가 필요하면 x와 a를 끝까지 보존한다. y는 뒤에서 쓴다고 놓는다(가정).
 * 위 막대 = live range, 아래 칸 = 설명용 값 배치.
 */
type Range = readonly [name: string, start: number, end: number];

const REUSE: readonly Range[] = [["x", 0, 1], ["a", 1, 2], ["y", 2, 9]];
const KEEP: readonly Range[] = [["x", 0, 3], ["a", 1, 3], ["y", 2, 9], ["a+x", 3, 9]];
const ROW_NAMES = ["x", "a", "y", "a+x"];

const SCENES = [
  { label: "x의 마지막 사용 전 · x=7", summary: "한 칸 사용", ranges: REUSE, step: 0, slots: ["x=7", "", ""], note: "막대는 값을 만든 뒤 마지막으로 읽을 때까지의 생존 구간이다. 1번 칸에 x를 둔다." },
  { label: "x의 마지막 사용 · a=x+1", summary: "x의 칸을 a에 배정", ranges: REUSE, step: 1, slots: ["a=8", "", ""], note: "이 계산이 x의 마지막 사용이므로 x의 막대가 여기서 끝난다. 이 모형에서는 같은 칸에 a를 둘 수 있다." },
  { label: "a의 마지막 사용 · y=2a", summary: "값 세 개에 한 칸", ranges: REUSE, step: 2, slots: ["y=16", "", ""], note: "이번에는 a를 마지막으로 읽었으므로 같은 칸을 y에 준다. 막대가 겹치지 않아 한 칸이면 된다." },
  { label: "끝에 a+x가 필요할 때 · a=x+1", summary: "두 칸 사용", ranges: KEEP, step: 1, slots: ["x=7", "a=8", ""], note: "이번에는 x를 나중에 또 읽어야 한다. x의 칸을 a에 줄 수 없어 한 칸을 더 쓴다." },
  { label: "끝에 a+x가 필요할 때 · y=2a", summary: "x와 a, y에 세 칸", ranges: KEEP, step: 2, slots: ["x=7", "a=8", "y=16"], note: "아직 x와 a를 읽어야 하는데 y가 생긴다. y도 뒤에서 쓴다고 가정하면 세 막대가 겹쳐 세 칸이 필요하다." },
  { label: "끝에 a+x가 필요할 때 · a+x", summary: "최대 세 칸과 한 칸 비교", ranges: KEEP, step: 3, slots: ["", "a+x=15", "y=16"], note: "a+x = 8 + 7 = 15를 구하면 x와 a의 막대가 끝나 칸이 빈다. 막대가 얼마나 겹치는지에 따라 필요한 칸 수가 달라진다. 실제 배정량은 해당 장치에 맞춰 컴파일한 결과로 확인한다." },
] as const;

const COL = 78;
const cx = (step: number) => 72 + step * COL;
const ROW_Y = (row: number) => 34 + row * 22;
const SLOT_Y = 134;
const SLOT_W = 104;

export default function ValueReuseViz() {
  return (
    <SceneShell
      eyebrow="생존 구간"
      title="같은 식도 값을 언제까지 쓰는지에 따라 칸 수가 달라진다"
      description="위 막대는 각 값을 보관하는 구간이고 아래 네모는 그때 쓰는 칸이다. x=7일 때를 설명하기 위해 임의로 배치했다."
      ariaLabel="x와 a, y의 생존 구간과 레지스터 재사용 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const hasFourth = scene.ranges === KEEP;
        const steps = ["x=7", "a=x+1", "y=2a", hasFourth ? "a+x" : "a+x 없음"];
        const slots: readonly string[] = scene.slots;
        return (
          <svg viewBox="0 0 360 180" className="mx-auto h-auto w-full max-w-[600px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {steps.map((text, step) => (
              <text key={step} x={cx(step)} y={16} fontSize={12} fontWeight={step === scene.step ? 700 : 400} textAnchor="middle" fill={step === scene.step ? "#2563eb" : "#64748b"}>{text}</text>
            ))}
            <line x1={cx(scene.step)} x2={cx(scene.step)} y1={22} y2={120} stroke="#2563eb" strokeWidth={1} strokeDasharray="3 3" />
            {ROW_NAMES.map((name, row) => {
              const range = scene.ranges.find(([rangeName]) => rangeName === name);
              return (
                <g key={name}>
                  <text x={8} y={ROW_Y(row) + 12} fontSize={12} fill="#64748b">{name}</text>
                  <line x1={40} x2={352} y1={ROW_Y(row) + 8} y2={ROW_Y(row) + 8} stroke="#94a3b8" strokeWidth={1} opacity={0.4} />
                  {range && range[1] <= scene.step && (
                    <rect
                      x={cx(range[1])}
                      y={ROW_Y(row) + 1}
                      width={Math.max(cx(Math.min(range[2], scene.step)) - cx(range[1]) + (range[2] > scene.step ? 10 : 0), 4)}
                      height={14}
                      rx={2}
                      fill="#2563eb"
                      opacity={0.45}
                    />
                  )}
                </g>
              );
            })}
            {slots.map((value, slot) => {
              const x = 12 + slot * (SLOT_W + 12);
              return (
                <g key={slot}>
                  <rect x={x} y={SLOT_Y} width={SLOT_W} height={38} rx={4} fill={value ? "#dbeafe" : "none"} stroke={value ? "#2563eb" : "#94a3b8"} strokeWidth={1} strokeDasharray={value ? undefined : "3 3"} />
                  <text x={x + SLOT_W / 2} y={SLOT_Y + 15} fontSize={10} textAnchor="middle" fill="#64748b">칸 {slot + 1}</text>
                  <text x={x + SLOT_W / 2} y={SLOT_Y + 30} fontSize={12} fontWeight={700} textAnchor="middle" fill={value ? "#1e3a8a" : "#94a3b8"}>{value || "비어 있음"}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
