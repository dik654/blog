import SceneShell from "./SceneShell";

/**
 * 본문 대응: #tv-partition — m16n8k16 A layout ((4,8),(2,2,2)):((32,1),(16,8,128)) 을 lane 5 에 대입.
 * TV layout 출력 33을 논리 16×16 좌표로 풀면 행 + 16·열 = 33 → (행 1, 열 2).
 * 이 정수는 A tensor의 memory address가 아니라 (thread, value)를 tile 좌표로 보내는 논리 좌표 encoding이다.
 * thread: lane 5 = 1 + 4·1 → 1·32 + 1·1 = 33 → (행 1, 열 2).
 * value stride 16 → 열+1, 8 → 행+8, 128 → 열+8 → 8칸.
 */
const N = 16;
const CELL = 17;
const X0 = 36;
const Y0 = 26;
const BASE = 33;

type Cell = readonly [number, number];
const toCell = (offset: number): Cell => [offset % N, Math.floor(offset / N)];
const offsetsUpTo = (modes: number): number[] =>
  [16, 8, 128].slice(0, modes).reduce<number[]>((acc, stride) => [...acc, ...acc.map((o) => o + stride)], [BASE]);

const SCENES = [
  { label: "스레드 축", summary: "1·32 + 1·1 = 33 → (1,2)", modes: 0, note: "5번 레인을 4로 나누면 나머지와 몫이 모두 1이다. 간격 (32,1)을 곱해 더하면 33이다. 열 우선으로 16행이므로 33을 16으로 나눈 나머지가 행 1, 몫이 열 2다." },
  { label: "간격 16", summary: "+16 → 열 +1", modes: 1, note: "열 우선 번호에 16을 더하면 같은 행의 다음 열이다. (1,2) 옆의 (1,3)을 고른다." },
  { label: "간격 8", summary: "+8 → 행 +8", modes: 2, note: "번호에 8을 더하면 같은 열에서 여덟 행 아래다. (9,2)와 (9,3)을 더하면 C에서 맡았던 네 칸과 위치가 같다." },
  { label: "간격 128", summary: "+128 → 열 +8 · 8칸", modes: 3, note: "번호에 128을 더하면 여덟 열 오른쪽이다. 10, 11번 열에도 네 칸이 더 있어 한 레인이 여덟 값을 든다. 32 × 8 = 256칸으로 16×16을 채운다." },
] as const;

export default function ALayoutViz() {
  return (
    <SceneShell
      eyebrow="A의 원소 배치"
      title="5번 레인이 A에서 맡는 여덟 칸을 찾는다"
      description="m16n8k16의 A 배치는 스레드와 값 번호를 16×16칸의 좌표로 바꾼다. 빨간 칸이 5번 레인의 몫이다. 안에 적힌 숫자는 열 우선으로 센 논리 번호다. 실제 메모리 주소는 별도로 구한다."
      ariaLabel="16×16 행렬 A에서 5번 레인이 맡은 여덟 칸의 위치"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const current = offsetsUpTo(scene.modes);
        const previous = scene.modes === 0 ? [] : offsetsUpTo(scene.modes - 1);
        const cells = new Map(current.map((o) => [toCell(o).join(","), o]));
        return (
          <svg viewBox={`0 0 ${X0 + N * CELL + 10} ${Y0 + N * CELL + 10}`} className="mx-auto block w-full max-w-[24rem]" role="img" aria-label="A의 5번 레인 배치">
            {Array.from({ length: N }, (_, i) => (
              <g key={`axis${i}`}>
                <text x={X0 + i * CELL + CELL / 2} y={Y0 - 8} textAnchor="middle" fontSize={8} className="fill-muted-foreground">
                  {i}
                </text>
                <text x={X0 - 5} y={Y0 + i * CELL + 12} textAnchor="end" fontSize={8} className="fill-muted-foreground">
                  {i}
                </text>
              </g>
            ))}
            <text x={6} y={Y0 - 8} fontSize={8} className="fill-muted-foreground">행\열</text>
            {Array.from({ length: N }, (_, r) =>
              Array.from({ length: N }, (_, c) => {
                const offset = cells.get(`${r},${c}`);
                const on = offset !== undefined;
                const isNew = on && !previous.includes(offset);
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={X0 + c * CELL + 1}
                      y={Y0 + r * CELL + 1}
                      width={CELL - 2}
                      height={CELL - 2}
                      rx={2}
                      fill={on ? "#dc2626" : "#94a3b8"}
                      fillOpacity={on ? (isNew ? 0.35 : 0.18) : 0.08}
                      stroke={on ? "#dc2626" : "#94a3b8"}
                      strokeOpacity={on ? 1 : 0.3}
                      strokeWidth={isNew ? 1.25 : 1}
                    />
                    {on && (
                      <text x={X0 + c * CELL + CELL / 2} y={Y0 + r * CELL + 12} textAnchor="middle" fontSize={7} fontWeight={700} className="fill-foreground">
                        {offset}
                      </text>
                    )}
                  </g>
                );
              }),
            )}
          </svg>
        );
      }}
    />
  );
}
