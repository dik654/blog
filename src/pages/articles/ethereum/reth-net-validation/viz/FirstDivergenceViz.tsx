import SceneShell from "../../reth-net/viz/SceneShell";

/**
 * 본문 대응: #experiment 마지막 문단 — 각 run은 한 경계만 바꾼다.
 * Discovery 알고리즘·handshake 구현·queue 설정·NIC 조건을 한꺼번에 바꾸면 첫 divergence를 찾을 수 없다.
 * 칸과 변경의 연결은 본문 표에서 온다: Candidate corpus → dial 순서, Handshake → identity·capability·Status,
 * Network config → queue, Runtime(NIC) → timeout·순서. Handshake 칸에서 처음 달라졌다는 설정은 그림용 가정이다.
 */
const STAGES = ["접속", "초기 확인", "활성", "자료 교환"] as const;

type Cell = "same" | "diff" | "skip" | "unknown";

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  changes: readonly string[];
  cells: readonly Cell[];
  candidateText: readonly string[];
  causes: readonly (readonly string[])[];
}[] = [
  {
    label: "아무것도 바꾸지 않음",
    summary: "네 칸의 기록이 모두 같다",
    note: "양쪽에서 같은 노드와 지원 목록, 체인 정보와 메시지를 쓴다. 정상 경로라면 네 칸의 결과가 모두 같아야 한다.",
    changes: [],
    cells: ["same", "same", "same", "same"],
    candidateText: ["같은 접속", "67 통과", "활성 1", "같은 자료"],
    causes: [[], [], [], []],
  },
  {
    label: "한 경계만 바꿈",
    summary: "공통 규격이 없어 초기 확인에서 달라진다",
    note: "정상 연결과 비교하기 위해 예시의 아래쪽에서만 공통 버전이 없게 했다. NoSharedCapabilities로 끝나므로 뒤 단계에 들어가지 않는다. 실제 두 판의 판정에는 양쪽에 같은 조건을 준다.",
    changes: ["공통 버전 없음"],
    cells: ["same", "diff", "skip", "skip"],
    candidateText: ["같은 접속", "NoShared\u200bCapabilities", "Status 전 종료", "자료 없음"],
    causes: [[], ["버전"], [], []],
  },
  {
    label: "네 가지를 한꺼번에",
    summary: "달라진 칸마다 원인 후보가 여럿",
    note: "네 조건을 함께 바꾸면 접속 순서부터 달라질 수 있다. 초기 확인에서 첫 차이가 나도 연결 절차와 네트워크 카드의 시간 초과나 순서 차이 중 무엇 때문인지 알기 어렵다.",
    changes: ["노드 탐색", "연결 절차", "대기열 설정", "통신 장치"],
    cells: ["unknown", "unknown", "unknown", "unknown"],
    candidateText: ["다를 수 있음", "다를 수 있음", "다를 수 있음", "다를 수 있음"],
    causes: [["탐색", "NIC"], ["연결", "NIC"], ["앞 칸 결과"], ["대기열", "NIC"]],
  },
];

const CELL_STYLE: Record<Cell, string> = {
  same: "border-border",
  diff: "border-[#d97706] bg-[#d97706]/10",
  skip: "border-dashed border-border text-muted-foreground",
  unknown: "border-dashed border-[#dc2626]",
};

const CELL_TAG: Record<Cell, string> = {
  same: "같음",
  diff: "첫 차이",
  skip: "도달 안 함",
  unknown: "원인 불명",
};

export default function FirstDivergenceViz() {
  return (
    <SceneShell
      eyebrow="한 번에 한 조건"
      title="어느 입력에서 처음 차이가 났는지 찾는다"
      description="위는 정상 연결의 기준 기록이다. 아래는 조건을 바꿨을 때의 예다. 실제로 두 판을 대조할 때는 각각 같은 조건에서 얻은 두 기록을 비교한다."
      ariaLabel="한 조건만 바꾼 사례와 네 가지 조건을 함께 바꾼 사례의 첫 차이 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3 text-xs">
            <div className="flex min-h-[3.5rem] flex-wrap content-start items-center gap-1.5">
              <span className="font-bold text-muted-foreground">바꾼 입력</span>
              {scene.changes.length === 0 ? (
                <span className="rounded border border-border px-2 py-0.5 text-muted-foreground">없음</span>
              ) : (
                scene.changes.map((change) => (
                  <span key={change} className="rounded border border-[#d97706] px-2 py-0.5 font-semibold text-amber-800 dark:text-amber-300">{change}</span>
                ))
              )}
            </div>
            <div className="grid grid-cols-[3.4rem_repeat(4,minmax(0,1fr))] gap-1 sm:grid-cols-[5.5rem_repeat(4,minmax(0,1fr))] sm:gap-2">
              <span />
              {STAGES.map((stage) => (
                <span key={stage} className="break-keep text-center text-[10px] font-bold text-muted-foreground sm:text-xs">{stage}</span>
              ))}
              <span className="self-center font-mono text-[9px] font-bold sm:text-[10px]">기준</span>
              {STAGES.map((stage, index) => (
                <div key={stage} className="min-w-0 rounded border border-border px-1 py-2 text-center text-[10px] leading-4 sm:text-xs">
                  {["기준 접속", "67 통과", "활성 1", "접수"][index]}
                </div>
              ))}
              <span className="self-center font-mono text-[9px] font-bold sm:text-[10px]">예시</span>
              {STAGES.map((stage, index) => (
                <div key={stage} className={`min-w-0 rounded border px-0.5 py-2 text-center text-[9px] leading-[0.875rem] sm:px-1 sm:text-xs sm:leading-4 ${CELL_STYLE[scene.cells[index]]}`}>
                  <span className="block break-all">{scene.candidateText[index]}</span>
                  <span className="mt-1 block break-keep text-[8px] font-bold sm:text-[10px]">{CELL_TAG[scene.cells[index]]}</span>
                </div>
              ))}
              <span className="self-start pt-1 text-[10px] font-bold text-muted-foreground">원인 후보</span>
              {STAGES.map((stage, index) => (
                <div key={stage} className="min-h-[2.75rem] min-w-0 space-y-0.5 pt-1 text-center text-[10px] leading-4">
                  {scene.causes[index].map((cause) => (
                    <span key={cause} className={`block break-keep ${scene.causes[index].length > 1 || scene.changes.length > 1 ?"text-red-700 dark:text-red-400" : "text-amber-800 dark:text-amber-300"}`}>{cause}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
