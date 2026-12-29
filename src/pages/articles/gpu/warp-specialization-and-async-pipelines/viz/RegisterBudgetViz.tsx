import SceneShell from "./SceneShell";

/**
 * 본문 대응: #warp-specialization — SM 레지스터 65,536개를 384 thread 에 나누는 두 방법.
 * 균등: 65,536 ÷ 384 ≈ 170.7 → 약 170.
 * setmaxnreg: 40×128 = 5,120, 232×256 = 59,392 (warpgroup 하나당 29,696), 합 64,512, 남는 1,024.
 */
const TOTAL = 65536;
const X0 = 12;
const BAR_W = 336;
const sx = (n: number) => (n / TOTAL) * BAR_W;

const PRODUCER = 40 * 128;
const CONSUMER_ONE = 232 * 128;
const USED = PRODUCER + 2 * CONSUMER_ONE;
const LEFTOVER = TOTAL - USED;
const EVEN_ONE = TOTAL / 3;

const SCENES = [
  { label: "레지스터 수", summary: "65,536개", note: "SM 하나에 레지스터가 65,536개 있다. 이 예에서는 블록 하나의 스레드 384개를 세 워프 그룹으로 나눠 그 안에서 쓴다." },
  { label: "똑같이 나누면", summary: "65,536 ÷ 384 ≈ 170", note: "똑같이 나누면 한 스레드에 약 170개가 돌아간다. 입력을 옮기는 0번 그룹도 계산하는 두 그룹과 같은 몫을 갖는다." },
  { label: "상한 조정", summary: "5,120 + 59,392 = 64,512", note: "생산자 128개는 40개씩 총 5,120개, 소비자 256개는 232개씩 총 59,392개다. 합쳐서 64,512개를 쓰면 1,024개가 남는다. 40과 232는 이 CUTLASS 커널에서 고른 값이다." },
] as const;

const C = { producer: "#0284c7", consumer: "#d97706", spare: "#94a3b8", line: "#64748b" } as const;

function Segment({ x, w, y, color, top, bottom }: { x: number; w: number; y: number; color: string; top: string; bottom: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={30} fill={`${color}26`} stroke={color} strokeWidth={1} />
      {w > 40 ? (
        <>
          <text x={x + w / 2} y={y + 13} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>{top}</text>
          <text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize={12} fill="currentColor">{bottom}</text>
        </>
      ) : null}
    </g>
  );
}

export default function RegisterBudgetViz() {
  return (
    <SceneShell
      eyebrow="레지스터 재분배"
      title="계산을 맡은 그룹에 레지스터를 더 준다"
      description="막대 전체는 SM 하나의 레지스터 65,536개다. 길이는 개수에 비례한다. setmaxnreg로 워프 그룹마다 스레드당 상한을 조정한다. WG0은 생산자이고 WG1과 WG2는 소비자다."
      ariaLabel="레지스터 65,536개를 똑같이 나눌 때와 그룹별로 다르게 나눌 때의 비교"
      scenes={SCENES}
      render={(active) => {
        const yEven = 54;
        const ySet = 128;
        return (
          <svg viewBox="0 0 360 196" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={16} fontSize={12} fill="currentColor" opacity={0.7}>0</text>
            <text x={X0 + BAR_W} y={16} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>65,536</text>
            <line x1={X0} y1={22} x2={X0 + BAR_W} y2={22} stroke={C.line} strokeWidth={1} />

            <text x={X0} y={yEven - 8} fontSize={12} fontWeight={700} fill="currentColor">{active === 0 ? "레지스터 65,536개" : "스레드마다 약 170개"}</text>
            {active === 0 ? (
              <rect x={X0} y={yEven} width={BAR_W} height={30} fill="#64748b1f" stroke={C.line} strokeWidth={1} />
            ) : (
              [0, 1, 2].map((wg) => (
                <Segment
                  key={wg}
                  x={X0 + wg * sx(EVEN_ONE)}
                  w={sx(EVEN_ONE)}
                  y={yEven}
                  color={wg === 0 ? C.producer : C.consumer}
                  top={`WG${wg}`}
                  bottom="128 × 약 170"
                />
              ))
            )}

            <g opacity={active === 2 ? 1 : 0.18}>
              <text x={X0} y={ySet - 8} fontSize={12} fontWeight={700} fill="currentColor">그룹별 상한은 40개, 232개, 232개</text>
              <Segment x={X0} w={sx(PRODUCER)} y={ySet} color={C.producer} top="" bottom="" />
              <Segment x={X0 + sx(PRODUCER)} w={sx(CONSUMER_ONE)} y={ySet} color={C.consumer} top="WG1" bottom="128 × 232" />
              <Segment x={X0 + sx(PRODUCER + CONSUMER_ONE)} w={sx(CONSUMER_ONE)} y={ySet} color={C.consumer} top="WG2" bottom="128 × 232" />
              <rect x={X0 + sx(USED)} y={ySet} width={sx(LEFTOVER)} height={30} fill="none" stroke={C.spare} strokeWidth={1} strokeDasharray="2 2" />
              <line x1={X0 + sx(PRODUCER) / 2} y1={ySet + 30} x2={X0 + sx(PRODUCER) / 2} y2={ySet + 42} stroke={C.producer} strokeWidth={1} />
              <text x={X0} y={ySet + 54} fontSize={12} fontWeight={700} fill={C.producer}>WG0 128 × 40 = 5,120</text>
              <line x1={X0 + sx(USED) + sx(LEFTOVER) / 2} y1={ySet + 30} x2={X0 + sx(USED) + sx(LEFTOVER) / 2} y2={ySet + 42} stroke={C.spare} strokeWidth={1} />
              <text x={X0 + BAR_W} y={ySet + 54} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.75}>남는 1,024</text>
            </g>
          </svg>
        );
      }}
    />
  );
}
