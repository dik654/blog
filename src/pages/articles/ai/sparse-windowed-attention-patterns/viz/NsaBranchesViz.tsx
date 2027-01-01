import SceneShell from "./SceneShell";

// 논문 10쪽의 설정을 쓴다. 두 문맥 길이와 점수로 고른 블록 번호는 그림용 가정이다.
// 길이는 현재까지 읽은 토큰 수다. 블록은 0번부터 세고 두 예 모두 블록 끝에 질의를 둔다.
const SEQ = 4096;
const BLOCK = 64;
const BLOCKS = SEQ / BLOCK;
const WINDOW = 512;
const PICK_A = [0, 2, 5, 9, 10, 14, 21, 22, 27, 30, 33, 38, 41, 47, 62, 63] as const;
const PICK_B = [0, 1, 4, 6, 8, 11, 13, 15, 17, 18, 20, 23, 25, 26, 38, 39] as const;
const summaries = (length: number) => Math.floor((length - 32) / 16) + 1;

const SCENES = [
  {
    label: "압축", summary: `4,096개 → 요약 ${summaries(SEQ)}개`, length: SEQ,
    note: "앞 128개를 32개씩 묶는다. 시작점을 16칸씩 옮기면 묶음 7개가 들어간다.",
  },
  {
    label: "선택", summary: "16개 × 64토큰 = 1,024토큰", length: SEQ,
    note: "첫 블록과 최근 두 블록은 항상 읽는다. 요약을 읽을 때 얻은 점수로 13개를 더 고른다.",
  },
  {
    label: "최근 창", summary: `최근 ${WINDOW}토큰`, length: SEQ,
    note: "창은 현재 토큰까지 512개를 따로 읽는다. 선택한 블록과 겹치는 위치도 있다.",
  },
  {
    label: "다른 질의", summary: `2,560개 → 요약 ${summaries(2560)}개`, length: 2560,
    note: "최근 두 블록은 62·63번에서 38·39번으로 옮겨 간다. 창도 따라간다. 점수로 고른 13개는 어떻게 바뀌었을까?",
  },
] as const;

// 선택 줄 한 칸은 64토큰이다. 고정 블록은 가운데를 비워 색 없이도 구별한다.
const BLOCK_WIDTH = 5;
const xOf = (length: number) => length / BLOCK * BLOCK_WIDTH;
const ROWS = ["압축", "선택", "창"] as const;
const FIXED = "#92400e";
const SCORED = "#155e93";

function Branches({ active }: { active: number }) {
  const { length } = SCENES[active];
  const picks: readonly number[] = length === SEQ ? PICK_A : PICK_B;
  const end = length / BLOCK;
  const count = length.toLocaleString("ko-KR");
  const dim = (row: number) => active === row || active === 3 ? 1 : 0.5;
  // 선택 결과는 2단계, 창은 3단계부터 보인다. 숨긴 동안에도 도표와 범례의 자리는 유지한다.
  const selected = active >= 1;
  const windowed = active >= 2;
  return (
    <div data-step={active} className="nsa-branches mx-auto grid w-full max-w-[28rem] grid-cols-1 gap-2 text-sm leading-5 tabular-nums">
      <div className="nsa-detail flex items-center gap-2">
        <span className="shrink-0">앞 128개 확대</span>
        <svg className="h-6 min-w-0 flex-1" viewBox="0 0 128 22" preserveAspectRatio="none"
          role="img" aria-label="32토큰씩 16칸 간격으로 겹치는 압축 블록 7개">
          {Array.from({ length: summaries(128) }, (_, i) => (
            <rect key={i} data-nsa-summary={i} style={{ animationDelay: `${i * 180}ms` }}
              x={i * 16 + 0.5} y={1 + (i % 2) * 11} width={31} height={9}
              fill="#e5def5" stroke="#6741a7" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      </div>
      <div className="grid grid-cols-[max-content_minmax(0,1fr)] items-center gap-x-2">
        <div className="nsa-scale relative col-start-2 flex justify-between">
          <span>0</span>
          <span className="absolute font-semibold" style={{ right: `${100 * (1 - length / SEQ)}%` }}>{count}개</span>
          {length < SEQ && <span>4,096</span>}
        </div>
        <div aria-hidden="true" className="nsa-tracks grid grid-rows-3 items-center">
          {ROWS.map((row, i) => <b key={row} className={i === active ? "text-primary" : "font-normal"}>{row}</b>)}
        </div>
        <svg viewBox={`0 0 ${xOf(SEQ)} 96`} className="nsa-tracks" preserveAspectRatio="none" role="img"
          aria-label={`현재까지 ${count}토큰을 요약 ${summaries(length)}개로 압축한다. ${selected
            ? `선택 줄은 블록 0번과 ${end - 2}번, ${end - 1}번을 고정하고 점수로 13개를 더 고른다.`
            : `선택 줄의 빈칸 하나는 ${BLOCK}토큰이다.`}${windowed ? ` 창은 최근 ${WINDOW}토큰이다.` : ""}`}>
          {ROWS.map((row, i) => (
            <g key={row} transform={`translate(0 ${32 * i + 6})`}>
              <rect width={xOf(SEQ)} height={20} fill="#eef2f6" />
              {length < SEQ && <rect x={xOf(length)} width={xOf(SEQ - length)} height={20}
                fill="white" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth={1} />}
            </g>
          ))}
          <rect y={6} width={xOf(length)} height={20} fill="#8262b5" opacity={dim(0)} />
          <g opacity={dim(1)}>
            {Array.from({ length: BLOCKS }, (_, block) => {
              if (block >= end) return null;
              const picked = picks.includes(block);
              const fixed = picked && (block === 0 || block >= end - 2);
              return (
                <g key={block} transform={`translate(${block * BLOCK_WIDTH + 0.5} 38)`}
                  data-block-kind={fixed ? "fixed" : picked ? "score" : undefined}
                  style={{ animationDelay: `${500 + 75 * picks.indexOf(block)}ms` }}>
                  <rect width={BLOCK_WIDTH - 1} height={20}
                    fill={!selected || !picked ? "white" : fixed ? FIXED : SCORED}
                    stroke={selected && picked ? "none" : "#94a3b8"} strokeWidth={0.5} />
                  {selected && fixed && <rect width={BLOCK_WIDTH - 1} y={8} height={4} fill="white" />}
                </g>
              );
            })}
          </g>
          <rect data-window x={xOf(length - WINDOW)} y={70} width={xOf(WINDOW)} height={20} fill="#117664" opacity={windowed ? dim(2) : 0} />
          <path d={`M${xOf(length) - 6} 0 h6 v6 Z`} fill="#17293e" />
        </svg>
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 font-semibold"
        style={{ visibility: selected ? undefined : "hidden" }}>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="grid h-5 w-2 grid-rows-2 gap-1" style={{ color: FIXED }}>
            <span className="bg-current" /><span className="bg-current" />
          </span>
          고정 3개
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-5 w-2" style={{ backgroundColor: SCORED }} />점수로 선택 13개
        </span>
      </div>
    </div>
  );
}

export default function NsaBranchesViz() {
  return (
    <SceneShell
      worked="blocks"
      eyebrow="Native Sparse Attention"
      title="점수로 고르는 블록은 몇 개일까?"
      description="가로축은 토큰 수다. 삼각형은 현재까지 읽은 범위의 끝이고 점선은 아직 읽지 않은 부분이다. 문맥 길이와 점수로 고른 블록의 위치는 그림을 위한 가정이다."
      ariaLabel="압축한 요약과 선택한 블록, 최근 창을 같은 축에서 비교한다."
      scenes={SCENES}
      render={active => <Branches active={active} />}
    />
  );
}
