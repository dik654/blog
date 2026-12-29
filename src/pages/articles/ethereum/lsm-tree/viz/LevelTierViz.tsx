import LsmSceneShell from "./LsmSceneShell";

/**
 * 본문 대응: #compaction — leveled는 level 내부 키 범위 겹침을 제한해 point read가 확인할 파일을 줄이지만
 * 큰 다음 level과 겹치는 바이트를 반복해 다시 쓸 수 있고, tiered 계열은 비슷한 크기의 run을 늦게 합쳐
 * 쓰기 증폭을 줄일 수 있지만 읽을 run 수와 임시 공간이 늘어날 수 있습니다.
 * 가로축 = 키 a~z. 파일 수와 경계, 찾는 키 k는 설명용 가정입니다.
 */
const W = 360;
const H = 196;
const LEFT = 46;
const STEP = 11.4;
const kx = (index: number) => LEFT + index * STEP;
const KEY_K = 10;
const READ_X = kx(KEY_K) + STEP / 2;

type Span = readonly [number, number];
const LETTERS = "abcdefghijklmnopqrstuvwxyz";
const spanLabel = (span: Span) => `${LETTERS[span[0]]}–${LETTERS[span[1]]}`;
const covers = (span: Span, index: number) => span[0] <= index && index <= span[1];
const overlaps = (a: Span, b: Span) => a[0] <= b[1] && b[0] <= a[1];

const L1: readonly Span[] = [[0, 7], [8, 15], [16, 25]];
const L2: readonly Span[] = [[0, 4], [5, 9], [10, 14], [15, 19], [20, 25]];
const MOVING: Span = [8, 15];
const RUNS: readonly Span[] = [[0, 25], [0, 25], [0, 25]];

const SCENES = [
  {
    label: "층별 병합과 키 범위",
    summary: "키 k를 찾을 때 층마다 파일 1개",
    note: "층별 병합에서는 L0 아래 같은 층 안의 키 범위가 겹치지 않게 한다. 그림의 L1과 L2에서 키 k를 찾으려면 각 층에서 한 파일만 열면 된다. 같은 키를 중복해 담는 공간도 줄어든다.",
  },
  {
    label: "층별 병합으로 아래층에 옮길 때",
    summary: "겹치는 L2 파일 3개를 다시 씀",
    note: "L1의 i–p 파일을 L2로 옮길 때는 범위가 겹치는 f–j, k–o, p–t 세 파일을 함께 읽어 새로 쓴다. 다음 층이 클수록 겹치는 양이 늘고 아래층으로 옮길 때마다 같은 바이트를 다시 쓸 수 있다.",
  },
  {
    label: "크기별 병합과 정렬 묶음",
    summary: "키 k를 찾을 때 묶음 3개",
    note: "크기별 병합에서는 비슷한 크기의 정렬 묶음들을 모아 둔다. 키 범위가 겹치므로 키 k를 찾으려면 세 묶음을 모두 읽어야 할 수도 있다.",
  },
  {
    label: "크기별 병합으로 모아서 합칠 때",
    summary: "기존 묶음과 결과를 함께 보관",
    note: "모아 두었다가 합치면 같은 바이트를 다시 쓰는 일이 줄어들 수 있다. 새 파일을 목록에 등록하기까지는 기존 묶음을 남겨야 해서 임시 공간이 더 들 수 있다. 입력 분포와 읽기, 쓰기의 비율을 함께 보고 방식을 고른다.",
  },
] as const;

function FileRect({ span, y, tone, label = true }: { span: Span; y: number; tone: "plain" | "hit" | "move" | "rewrite" | "ghost" | "out"; label?: boolean }) {
  const x = kx(span[0]) + 1;
  const width = (span[1] - span[0] + 1) * STEP - 2;
  const stroke = tone === "hit" || tone === "out" ? "#2563eb" : tone === "move" || tone === "rewrite" ? "#d97706" : "#94a3b8";
  const fill = tone === "rewrite" ? "#fef3c7" : tone === "hit" || tone === "out" ? "#dbeafe" : tone === "move" ? "#fef3c7" : "#f8fafc";
  return (
    <g>
      <rect x={x} y={y} width={width} height={24} rx={4} fill={tone === "ghost" ? "none" : fill} stroke={stroke} strokeWidth={1} strokeDasharray={tone === "ghost" ? "4 3" : undefined} />
      {label ? (
        <text x={x + width / 2} y={y + 16} textAnchor="middle" fontSize={11} fill={tone === "ghost" ? "#64748b" : "#334155"}>
          {spanLabel(span)}
        </text>
      ) : null}
    </g>
  );
}

function Axis() {
  return (
    <g>
      <line x1={kx(0)} x2={kx(26)} y1={H - 22} y2={H - 22} stroke="#94a3b8" strokeWidth={1} />
      <text x={kx(0)} y={H - 8} fontSize={11} fill="#64748b">a</text>
      <text x={kx(26)} y={H - 8} textAnchor="end" fontSize={11} fill="#64748b">z</text>
      <text x={(kx(0) + kx(26)) / 2} y={H - 8} textAnchor="middle" fontSize={11} fill="#64748b">키 범위</text>
    </g>
  );
}

function ReadLine({ top, bottom }: { top: number; bottom: number }) {
  return (
    <g>
      <line x1={READ_X} x2={READ_X} y1={top} y2={bottom} stroke="#2563eb" strokeWidth={1} strokeDasharray="3 3" />
      <text x={READ_X} y={top - 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#2563eb">k</text>
    </g>
  );
}

export default function LevelTierViz() {
  return (
    <LsmSceneShell
      eyebrow="파일을 합칠 때 드는 비용"
      title="키 범위를 겹치지 않게 정리할까, 여러 묶음을 모아서 합칠까?"
      description="가로축은 키 범위이고 막대는 파일 하나를 나타낸다. 파일 수와 범위, 찾는 키 k는 설명을 위해 정했다."
      ariaLabel="같은 층의 파일끼리 겹치지 않게 정리하는 방식과 겹치는 정렬 묶음을 모아 두었다가 합치는 방식 비교"
      scenes={SCENES}
      render={(active) => {
        const leveled = active <= 1;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {leveled ? (
              <g>
                <text x={4} y={52} fontSize={11} fontWeight={700} fill="#64748b">L1</text>
                <text x={4} y={118} fontSize={11} fontWeight={700} fill="#64748b">L2</text>
                {L1.map((span) => (
                  <FileRect
                    key={`l1-${span[0]}`}
                    span={span}
                    y={36}
                    tone={active === 0 ? (covers(span, KEY_K) ? "hit" : "plain") : span === MOVING ? "move" : "plain"}
                  />
                ))}
                {L2.map((span) => (
                  <FileRect
                    key={`l2-${span[0]}`}
                    span={span}
                    y={102}
                    tone={active === 0 ? (covers(span, KEY_K) ? "hit" : "plain") : overlaps(span, MOVING) ? "rewrite" : "plain"}
                  />
                ))}
                {active === 0 ? <ReadLine top={24} bottom={132} /> : null}
                {active === 1 ? (
                  <g>
                    <line x1={(kx(MOVING[0]) + kx(MOVING[1] + 1)) / 2} x2={(kx(MOVING[0]) + kx(MOVING[1] + 1)) / 2} y1={62} y2={98} stroke="#d97706" strokeWidth={1} />
                    <path d={`M ${(kx(MOVING[0]) + kx(MOVING[1] + 1)) / 2 - 4} 92 L ${(kx(MOVING[0]) + kx(MOVING[1] + 1)) / 2} 99 L ${(kx(MOVING[0]) + kx(MOVING[1] + 1)) / 2 + 4} 92`} fill="none" stroke="#d97706" strokeWidth={1} />
                    <text x={kx(26)} y={150} textAnchor="end" fontSize={11} fill="#b45309">주황 = 다시 읽고 쓰는 파일</text>
                  </g>
                ) : (
                  <text x={kx(26)} y={150} textAnchor="end" fontSize={11} fill="#2563eb">파랑 = k를 찾을 때 여는 파일</text>
                )}
              </g>
            ) : (
              <g>
                {RUNS.map((span, index) => (
                  <g key={`run-${index}`}>
                    <text x={4} y={34 + index * 32} fontSize={11} fontWeight={700} fill="#64748b">run {index + 1}</text>
                    <FileRect span={span} y={18 + index * 32} tone={active === 2 ? "hit" : "ghost"} label={false} />
                  </g>
                ))}
                {active === 2 ? <ReadLine top={12} bottom={118} /> : null}
                {active === 2 ? (
                  <text x={kx(26)} y={140} textAnchor="end" fontSize={11} fill="#2563eb">세 묶음 모두 k 범위를 덮음</text>
                ) : (
                  <g>
                    <text x={4} y={146} fontSize={11} fontWeight={700} fill="#64748b">결과</text>
                    <FileRect span={[0, 25]} y={130} tone="out" label={false} />
                    <text x={(kx(0) + kx(26)) / 2} y={124} textAnchor="middle" fontSize={11} fill="#64748b">점선 입력은 설치 전까지 남음</text>
                  </g>
                )}
              </g>
            )}
            <Axis />
          </svg>
        );
      }}
    />
  );
}
