import SceneShell from "./SceneShell";

/**
 * 본문 대응: #parallel-frontier — block 안에서 끝나는 작은 stage는 shared memory와 block barrier로 묶고,
 * 여러 blocks가 참여하는 경계는 kernel launch를 나누거나 cooperative 조건을 검증한다.
 * N=8 radix-2, pair 거리 1·2·4(개요 Viz와 같은 순서). block 하나가 원소 4개를 맡는다고 가정.
 */
const N = 8;
const BLOCK = 4;
const W = 360;
const H = 204;
const KERNEL_Y = 120;
const X0 = 62;
const DX = 37;
const ROW_Y = [56, 100, 150] as const;
const DIST = [1, 2, 4] as const;
const CROSS_COLOR = "#dc2626";
const LOCAL_COLOR = "#2563eb";

const x = (i: number) => X0 + i * DX;
const pairsOf = (d: number) =>
  Array.from({ length: N }, (_, i) => i).filter((i) => i % (2 * d) < d).map((i) => [i, i + d] as const);

const SCENES = [
  { label: "0단계, 거리 1", summary: "(0↔1)(2↔3)(4↔5)(6↔7)", note: "네 쌍 모두 각자 같은 블록에 있는 원소끼리 짝을 이룬다. 한 블록의 스레드들이 공유 메모리에서 값을 주고받고 블록 배리어로 완료를 맞춘다." },
  { label: "1단계, 거리 2", summary: "(0↔2)(1↔3)(4↔6)(5↔7)", note: "거리가 두 칸으로 늘어도 짝은 블록 안에 있다. 0단계의 출력을 읽기 전에 같은 블록의 스레드들이 배리어에서 기다리면 된다." },
  { label: "2단계, 거리 4", summary: "(0↔4)(1↔5)(2↔6)(3↔7)", note: "각 짝의 한쪽은 블록 A에, 다른 쪽은 블록 B에 있다. 블록 배리어로는 다른 블록도 1단계를 마쳤는지 알 수 없다." },
  { label: "두 블록의 완료를 확인한다", summary: "0단계와 1단계를 묶고 2단계를 나눈다", note: "앞의 두 단계는 블록 배리어로 한 커널 안에서 처리할 수 있다. 블록을 가로지르는 2단계 앞에서는 커널을 나누거나 협력 실행 조건을 확인한다." },
] as const;

export default function NttBlockBoundaryViz() {
  return (
    <SceneShell
      eyebrow="단계와 블록"
      title="짝이 블록 밖에 있으면 어디서 기다릴까"
      description="원소 여덟 개를 두 개씩 묶는 NTT를 블록 둘에 네 개씩 나눠 맡긴다. 점은 배열 원소, 곡선은 버터플라이의 짝이다. 짝의 순서는 첫 그림과 같다."
      ariaLabel="원소 여덟 개를 변환할 때 처음 두 단계는 같은 블록에서, 2단계는 서로 다른 블록에서 짝을 찾는 모습"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {[0, 1].map((b) => (
            <g key={b}>
              <rect x={x(b * BLOCK) - 14} y={24} width={DX * (BLOCK - 1) + 28} height={152} rx={8} fill="none" stroke="#94a3b8" strokeWidth={1} />
              <text x={x(b * BLOCK) + (DX * (BLOCK - 1)) / 2} y={17} textAnchor="middle" fontSize={13} fill="#64748b">
                블록 {b === 0 ? "A" : "B"} · 원소 {b * BLOCK}–{b * BLOCK + BLOCK - 1}
              </text>
            </g>
          ))}
          {active === 3 && (
            <g>
              <line x1={6} x2={W - 6} y1={KERNEL_Y} y2={KERNEL_Y} stroke={CROSS_COLOR} strokeWidth={1.25} strokeDasharray="4 3" />
            </g>
          )}
          {DIST.map((d, row) => {
            const on = active === 3 || active === row;
            const y = ROW_Y[row];
            return (
              <g key={d} opacity={on ? 1 : 0.22}>
                <text x={6} y={y + 4} fontSize={13} fontWeight={700} fill="#475569">{row}단계</text>
                {pairsOf(d).map(([a, c]) => {
                  const cross = Math.floor(a / BLOCK) !== Math.floor(c / BLOCK);
                  const lift = 9 + d * 3;
                  return (
                    <path
                      key={`${a}-${c}`}
                      d={`M ${x(a)} ${y} Q ${(x(a) + x(c)) / 2} ${y - lift * 2} ${x(c)} ${y}`}
                      fill="none"
                      stroke={cross ? CROSS_COLOR : LOCAL_COLOR}
                      strokeWidth={1.25}
                      strokeDasharray={cross ? "4 3" : undefined}
                    />
                  );
                })}
                {Array.from({ length: N }, (_, i) => (
                  <g key={i}>
                    <circle cx={x(i)} cy={y} r={4} fill="#475569" />
                    {row === 2 && <text x={x(i)} y={y + 16} textAnchor="middle" fontSize={13} fill="#64748b">{i}</text>}
                  </g>
                ))}
              </g>
            );
          })}
          {active === 3 && (
            <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={CROSS_COLOR}>가로 점선은 커널을 나누는 위치다.</text>
          )}
        </svg>
      )}
      note="실선은 같은 블록에 있는 짝이다. 블록 배리어로 충분하다. 점선은 다른 블록에 있는 짝이다. 커널을 나누거나 협력 실행 조건을 확인한다. 블록당 원소 네 개는 예시다."
    />
  );
}
