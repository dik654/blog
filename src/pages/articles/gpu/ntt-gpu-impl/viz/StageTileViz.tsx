import SceneShell from "./SceneShell";

/**
 * 본문 대응: #stage-tile "Shared memory에 여러 stages를 묶으면 global traffic이 줄어듭니다 … Tile 밖 stage에는
 * kernel boundary나 검증된 global synchronization이 필요합니다."
 * pair는 글의 식 h=2^s, j=t mod h, g=floor(t/h), (2hg+j, 2hg+j+h)로 N=8, t=0..3에서 계산합니다.
 * block 하나가 원소 4개를 맡는 tile 크기와 traffic 단순 모델은 설명용 가정입니다.
 */
const N = 8;
const TILE = 4;
const ELEMENT_BYTES = 32;

const pairsOf = (s: number): readonly (readonly [number, number])[] => {
  const h = 2 ** s;
  return [0, 1, 2, 3].map((t) => {
    const j = t % h;
    const g = Math.floor(t / h);
    const i0 = 2 * h * g + j;
    return [i0, i0 + h] as const;
  });
};

const STAGES = [0, 1, 2].map((s) => pairsOf(s));

const crosses = ([a, b]: readonly [number, number]) => Math.floor(a / TILE) !== Math.floor(b / TILE);

type Scene = { label: string; summary: string; note: string; stage: number };

const SCENES: readonly Scene[] = [
  {
    label: "단계 s=0 · h=1",
    summary: "(0,1) (2,3) (4,5) (6,7)",
    note: "0단계에서 짝의 거리는 1이다. 스레드 네 개가 이웃한 두 원소씩 맡는다. 한 블록의 스레드가 공유 메모리에 함께 올린 원소 네 개를 타일이라고 하자. 모든 짝이 타일 안에 있다.",
    stage: 0,
  },
  {
    label: "단계 s=1 · h=2",
    summary: "(0,2) (1,3) (4,6) (5,7)",
    note: "블록 안의 모든 스레드가 0단계를 마칠 때까지 기다린다. 1단계도 두 원소가 같은 타일에 있어 전역 메모리를 거치지 않고 이어서 계산할 수 있다. 3번 스레드는 5번과 7번을 맡는다.",
    stage: 1,
  },
  {
    label: "단계 s=2 · h=4",
    summary: "(0,4) (1,5) (2,6) (3,7) · 타일 사이",
    note: "거리가 4가 되면 모든 짝이 두 타일에 걸친다. 다른 블록이 기록한 값을 읽어야 하지만 블록 안에서 기다리면 자기 블록의 순서만 맞는다. 다음 커널로 나누거나 검증된 전역 동기화를 쓴다.",
    stage: 2,
  },
  {
    label: "앞의 두 단계를 합치면",
    summary: "전역 메모리 왕복 3회 → 2회",
    note: "단계마다 여덟 원소를 읽고 쓰면 2×8×32×3=1,536바이트다. 0단계와 1단계를 공유 메모리에서 합치고 2단계만 따로 실행한다고 하자. 커널마다 한 번씩 읽고 쓰면 1,024바이트로 준다. 블록 안의 대기 지점과 공유 메모리 용량, 뱅크 배치도 확인해야 한다.",
    stage: 3,
  },
];

const W = 480;
const H = 250;
const X0 = 92;
const DX = 52;
const Y: readonly number[] = [46, 102, 158, 214];
const x = (i: number) => X0 + i * DX;

const BLUE = "#2563eb";
const RED = "#dc2626";
const GREY = "#94a3b8";

function passBytes(passes: number) {
  return 2 * N * ELEMENT_BYTES * passes;
}

export default function StageTileViz() {
  return (
    <SceneShell
      eyebrow="단계와 타일"
      title="짝의 거리가 4면 다른 블록을 기다려야 한다"
      description="위에서 아래로 여덟 칸의 배열이 세 단계를 지난다. X자 선 한 쌍이 나비 연산 하나이고 세로 점선은 타일 경계다. 한 블록이 네 칸을 맡는다고 가정했다. 2단계에서 짝의 거리가 4가 되면 두 원소가 서로 다른 타일에 놓인다."
      ariaLabel="여덟 칸의 배열을 세 단계로 변환할 때 짝을 이루는 칸과 타일의 경계, 전역 메모리 접근 횟수"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const fused = scene.stage === 3;
        return (
          <div className="min-w-0 space-y-4">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full max-w-[440px]" role="img" aria-label="butterfly network">
              <rect x={x(0) - 22} y={16} width={DX * 3 + 44} height={H - 26} rx={8} fill="none" stroke={GREY} strokeWidth={1} />
              <rect x={x(4) - 22} y={16} width={DX * 3 + 44} height={H - 26} rx={8} fill="none" stroke={GREY} strokeWidth={1} />
              <text x={x(0) - 16} y={33} fontSize={14} fill={GREY}>블록 A</text>
              <text x={x(4) - 16} y={33} fontSize={14} fill={GREY}>블록 B</text>
              <line x1={(x(3) + x(4)) / 2} y1={10} x2={(x(3) + x(4)) / 2} y2={H - 4} stroke={GREY} strokeWidth={1} strokeDasharray="4 4" />

              {STAGES.map((pairs, s) => {
                const current = fused ? true : s === scene.stage;
                const done = !fused && s < scene.stage;
                return (
                  <g key={s} opacity={current ? 1 : done ? 0.55 : 0.15}>
                    {pairs.map((pair) => {
                      const [a, b] = pair;
                      const color = current && crosses(pair) ? RED : current ? BLUE : GREY;
                      return (
                        <g key={`${a}-${b}`} stroke={color} strokeWidth={current ? 1.25 : 1}>
                          <line x1={x(a)} y1={Y[s] + 11} x2={x(a)} y2={Y[s + 1] - 11} />
                          <line x1={x(b)} y1={Y[s] + 11} x2={x(b)} y2={Y[s + 1] - 11} />
                          <line x1={x(a)} y1={Y[s] + 11} x2={x(b)} y2={Y[s + 1] - 11} />
                          <line x1={x(b)} y1={Y[s] + 11} x2={x(a)} y2={Y[s + 1] - 11} />
                        </g>
                      );
                    })}
                    <text x={4} y={(Y[s] + Y[s + 1]) / 2 - 3} fontSize={15} fontWeight={700} fill={current ? (s === 2 ? RED : BLUE) : GREY} stroke="none">
                      <tspan x={4}>s={s}</tspan>
                      <tspan x={4} dy={18}>h={2 ** s}</tspan>
                    </text>
                  </g>
                );
              })}

              {Y.map((y, layer) => (
                <g key={y}>
                  {Array.from({ length: N }, (_, i) => (
                    <g key={i}>
                      <circle cx={x(i)} cy={y} r={10} fill="none" stroke={layer === 0 ? "#64748b" : GREY} strokeWidth={1} />
                      <text x={x(i)} y={y + 4.5} fontSize={13} textAnchor="middle" fill="#64748b">
                        {i}
                      </text>
                    </g>
                  ))}
                </g>
              ))}
            </svg>

            <div className="grid gap-2 text-xs sm:grid-cols-3">
              {[0, 1, 2].map((s) => {
                const crossing = STAGES[s].some(crosses);
                const lit = fused || s === scene.stage;
                return (
                  <div
                    key={s}
                    className={`rounded-lg border bg-background px-3 py-2 ${lit ? (crossing ? "border-[#dc2626]" : "border-[#2563eb]") : "border-border text-muted-foreground"}`}
                  >
                    <span className="font-mono font-bold">s={s}</span>{" "}
                    {crossing ? "타일 사이 · 커널 분리 또는 전역 동기화" : s === 0 ? "타일 안 · 공유 메모리 사용" : "타일 안 · 앞 단계 완료 대기"}
                  </div>
                );
              })}
            </div>

            <div className={`space-y-1.5 text-xs transition-opacity duration-300 motion-reduce:transition-none ${fused ? "opacity-100" : "opacity-30"}`}>
              {[
                { label: "각 단계 별도 실행", passes: 3 },
                { label: "0·1단계 합침", passes: 2 },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)_4.5rem] items-center gap-2">
                  <span>{row.label}</span>
                  <div className="flex h-4 min-w-0 gap-0.5">
                    {Array.from({ length: row.passes }, (_, p) => (
                      <div key={p} className="h-full w-1/3 rounded-sm" style={{ backgroundColor: row.passes === 3 ? GREY : BLUE }} />
                    ))}
                  </div>
                  <span className="text-right font-mono">{passBytes(row.passes).toLocaleString("en-US")}B</span>
                </div>
              ))}
              <p className="text-xs text-muted-foreground">한 칸은 여덟 원소를 전역 메모리에서 한 번씩 읽고 쓰는 양이다. 8×32×2=512바이트다.</p>
            </div>
          </div>
        );
      }}
    />
  );
}
