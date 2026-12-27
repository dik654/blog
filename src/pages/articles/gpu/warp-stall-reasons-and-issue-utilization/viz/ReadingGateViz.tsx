import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #reading-procedure 와 AlgorithmBlock — 위에서 아래로 읽는 문을 사례별로 따라간다.
 * 기준 80%·90%, DRAM 80%·20% 는 글의 값이다. 사례의 통과 값 중 글에 없는 것은 (가정)으로 표시한다.
 */
type Status = "pass" | "stop" | "skip";

const GATES = [
  "SM 활동이 80% 미만인가?",
  "발행률이 90% 이상인가?",
  "차례를 자주 양보했나?",
  "가장 잦은 대기와 명령 주소",
  "long이면 DRAM 처리량",
  "한 가지를 바꾸고 따로 시간 측정",
] as const;

const PASS_TO_STALL: readonly (readonly [Status, string])[] = [["pass", "아니요, 98%"], ["pass", "아니요, 40%"], ["pass", "아니요 (가정)"], ["pass", "long scoreboard 60%"]];
const NOT_READ: readonly [Status, string] = ["skip", "읽지 않음"];

const CASES: readonly { label: string; summary: string; note: string; rows: readonly (readonly [Status, string])[] }[] = [
  {
    label: "SM 절반이 빈 경우",
    summary: "첫 단계에서 중단",
    note: "마지막 차례에 SM 절반이 비었다. 워프가 기다리는 시간을 줄여도 빈 SM에 일이 생기지는 않는다.",
    rows: [["stop", "약 50% → 블록 수와 실행 간격"], NOT_READ, NOT_READ, NOT_READ, NOT_READ, NOT_READ],
  },
  {
    label: "발행률 95%",
    summary: "long 60% 관측",
    note: "명령을 거의 매 클록 냈다. 메모리 대기 표본이 많아도 그 대기를 줄여 시간을 단축할 수 있는지 확인해야 한다.",
    rows: [["pass", "80% 이상 가정"], ["stop", "95% → 실행 파이프 확인"], NOT_READ, NOT_READ, NOT_READ, NOT_READ],
  },
  {
    label: "DRAM 처리량이 높음",
    summary: "전송량 줄이기",
    note: "대역폭이 한계라고 가정한다. 데이터를 다시 써 HBM을 오가는 바이트 수를 줄여 본다.",
    rows: [...PASS_TO_STALL, ["stop", "최대치의 80% 이상 → 전송량 절감"], ["skip", "변경 뒤"]],
  },
  {
    label: "DRAM 처리량이 낮음",
    summary: "동시 읽기 늘리기",
    note: "동시에 처리하는 요청이 부족한 경우다. 최대치의 20% 이상 80% 미만인 구간은 이 예로 판정하지 않는다.",
    rows: [...PASS_TO_STALL, ["stop", "20% 미만 → 독립 읽기 늘리기"], ["skip", "변경 뒤"]],
  },
  {
    label: "다시 재기",
    summary: "세 값의 방향을 함께",
    note: "대기 비율이 줄어도 실행 시간이 그대로면 이 변경으로 빨라졌다고 볼 수 없다.",
    rows: [...PASS_TO_STALL, ["pass", "한 가지 변경"], ["stop", "대기 비율과 발행률, 시간 기록"]],
  },
];

const BADGE: Record<Status, string> = { pass: "통과", stop: "여기", skip: "—" };
const ROW_CLASS: Record<Status, string> = {
  pass: "border-border",
  stop: "border-primary bg-primary/10",
  skip: "border-dashed border-border/60 opacity-45",
};

const SCENES = CASES.map(({ label, summary, note }) => ({ label, summary, note }));

export default function ReadingGateViz() {
  return (
    <SceneShell
      eyebrow="읽는 순서"
      title="SM 활동과 발행률부터 보고 대기 원인을 좁힌다"
      description="한 줄씩 위에서 아래로 읽는다. 예시 기준으로 판단한 뒤 프로파일러를 끄고 같은 조건에서 실행 시간을 잰다."
      ariaLabel="사례별로 판정 순서를 따라가며 어디서 멈추는지 보여 주는 그림"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={CASES.map((item) => (
            <ol key={item.label} className="grid gap-1">
              {GATES.map((gate, index) => {
                const [status, value] = item.rows[index];
                return (
                  <li key={gate} className={`grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-1.5 border px-1.5 py-0.5 ${ROW_CLASS[status]}`}>
                    <span className={`text-center font-mono text-xs ${status === "stop" ? "font-bold text-primary" : "text-muted-foreground"}`}>{BADGE[status]}</span>
                    <span className="min-w-0 text-xs leading-[1.1rem] sm:text-sm sm:leading-5">
                      <span className="block font-semibold">{gate}</span>
                      <span className="block text-muted-foreground">{value}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          ))}
        />
      )}
    />
  );
}
