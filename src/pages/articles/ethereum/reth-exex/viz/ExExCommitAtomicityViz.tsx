import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #durable-apply — Extension A가 103′~105′를 적용한 뒤 파생 행과 ExExHead가 함께 확정되지 않으면
 * 재시작 위치가 어긋난다. 칸 = 각 block의 파생 행, ▲ = 저장된 ExExHead, 아래 줄 = 재시작 뒤 결과.
 */
const SLOTS = ["102", "103′", "104′", "105′"] as const;

type Row = "kept" | "written" | "missing";

interface AtomicityScene {
  label: string;
  summary: string;
  rows: readonly Row[];
  head: number;
  restart: readonly string[];
  outcome: string;
  note: string;
}

const SCENES: readonly AtomicityScene[] = [
  {
    label: "함께 저장",
    summary: "행과 위치 105′ 함께 확정",
    rows: ["kept", "written", "written", "written"],
    head: 3,
    restart: ["", "", "", ""],
    outcome: "105′ 다음부터 이어 간다",
    note: "확장 기능이 바꾼 행과 처리한 위치를 자기 데이터베이스의 한 트랜잭션에 묶는다. 행과 위치가 함께 남으므로 다음 실행에서 105′ 다음부터 이어 간다.",
  },
  {
    label: "행만 저장",
    summary: "행은 105′까지 · 위치는 102",
    rows: ["kept", "written", "written", "written"],
    head: 0,
    restart: ["", "다시 적용", "다시 적용", "다시 적용"],
    outcome: "102 다음부터 같은 구간을 또 쓸 수 있다",
    note: "바꾼 행은 저장했는데 위치가 102에 남았다. 다시 시작하면 102 다음부터 받으므로 이미 쓴 103′~105′를 또 처리할 수 있다.",
  },
  {
    label: "위치만 저장",
    summary: "위치는 105′ · 행은 빠짐",
    rows: ["kept", "missing", "missing", "missing"],
    head: 3,
    restart: ["", "건너뜀", "건너뜀", "건너뜀"],
    outcome: "105′ 다음부터 받아 빠진 행을 건너뛴다",
    note: "이번에는 위치만 105′로 바뀌었다. 재시작하면 그다음부터 받기 때문에 103′~105′를 건너뛴다. 빠진 행이 채워지지 않는다.",
  },
];

const ROW_STYLE: Record<Row, { text: string; className: string }> = {
  kept: { text: "기존 행", className: "border-border text-muted-foreground" },
  written: { text: "행 있음", className: "border-[#2563eb] text-[#2563eb] bg-[#2563eb]/10" },
  missing: { text: "행 없음", className: "border-dashed border-[#dc2626] text-[#dc2626]" },
};

export default function ExExCommitAtomicityViz() {
  return (
    <SceneShell
      eyebrow="로컬 확정 단위"
      title="행과 ExExHead가 따로 남으면 재시작 위치가 어긋난다"
      description="A가 새 구간 103′~105′를 반영한 직후 멈췄다. 저장한 자료에 따라 재시작 결과가 어떻게 달라질까? ExExHead는 A가 반영을 마쳤다고 기록한 마지막 블록이다."
      ariaLabel="행과 처리 위치를 함께 저장했을 때와 둘 중 한쪽만 남았을 때를 비교하는 세 장면"
      scenes={SCENES}
      render={(active) => {
        return (
          <StableSceneStack
            active={active}
            scenes={SCENES.map((_, step) => (
              <div key={step} className="min-w-0 space-y-2 text-xs">
                <div className="grid grid-cols-[4.5rem_repeat(4,minmax(0,1fr))] items-center gap-1.5 sm:grid-cols-[6rem_repeat(4,minmax(0,1fr))] sm:gap-2">
                  <span className="text-[11px] text-muted-foreground">블록</span>
                  {SLOTS.map((slot) => (
                    <span key={slot} className="text-center font-mono font-bold">{slot}</span>
                  ))}

                  <span className="text-[11px] text-muted-foreground">파생 행</span>
                  {SCENES[step].rows.map((row, index) => (
                    <span key={SLOTS[index]} className={`rounded-md border px-1 py-2 text-center text-[11px] leading-4 ${ROW_STYLE[row].className}`}>
                      {ROW_STYLE[row].text}
                    </span>
                  ))}

                  <span className="text-[11px] text-muted-foreground">ExExHead</span>
                  {SLOTS.map((slot, index) => (
                    <span key={slot} className={`text-center font-mono text-[11px] leading-4 ${index === SCENES[step].head ? "font-bold text-[#b45309]" : "text-transparent"}`}>
                      ▲ 위치
                    </span>
                  ))}

                  <span className="text-[11px] text-muted-foreground">재시작 뒤</span>
                  {SCENES[step].restart.map((mark, index) => (
                    <span
                      key={SLOTS[index]}
                      className={`rounded-md px-1 py-1.5 text-center text-[11px] leading-4 ${
                        mark === "다시 적용" ? "bg-[#d97706]/15 font-semibold text-[#b45309]" : mark === "건너뜀" ? "bg-[#dc2626]/10 font-semibold text-[#dc2626]" : "text-transparent"
                      }`}
                    >
                      {mark || "·"}
                    </span>
                  ))}
                </div>
                <p className="border-t border-border pt-2 text-[12px] font-semibold leading-5 sm:text-sm">{SCENES[step].outcome}</p>
              </div>
            ))}
          />
        );
      }}
    />
  );
}
