import SceneShell from "./SceneShell";

/**
 * 본문 대응: #source-pipeline — SIMULATE_IO를 켜면 host memcpy가 cycleDone 대기보다 앞에 놓인다.
 * 앞의 두 장면은 원문 processWithStreams의 코드 순서, 셋째 장면은 본문이 말한 옮김의 원칙입니다.
 */
type Tone = "plain" | "host" | "wait" | "bad";
type Step = readonly [string, Tone];

const LOOP: readonly Step[] = [
  ["cycleDone[next] 대기", "wait"],
  ["kernel(current)", "plain"],
  ["H2D(next)", "plain"],
  ["D2H(current)", "plain"],
  ["record cycleDone[current]", "plain"],
];

const SCENES: readonly { label: string; summary: string; note: string; steps: readonly Step[] }[] = [
  { label: "옵션을 끈 경우", summary: "대기가 맨 앞", steps: LOOP, note: "원문은 반복을 시작할 때 다음 슬롯의 표식을 기다린다. 호스트는 버퍼의 내용을 직접 읽거나 쓰지 않는다." },
  { label: "SIMULATE_IO를 켠 경우", summary: "대기 앞의 두 memcpy", steps: [["결과 저장", "bad"], ["새 입력 읽기", "bad"], ...LOOP], note: "호스트가 memcpy 두 번을 cycleDone 대기보다 먼저 실행한다. 복사가 끝났는지 확인하기 전에 호스트가 버퍼에 접근한다." },
  { label: "다른 프로그램에 쓸 때", summary: "복사 완료 확인 뒤 접근", steps: [["복사 제출", "plain"], ["복사 완료 확인", "wait"], ["입력 갱신과 출력 읽기", "host"]], note: "입력을 덮어쓰거나 출력을 읽으려면 호스트가 각 복사의 완료를 확인한 뒤 버퍼에 접근하도록 순서를 바꾼다." },
];

const TONE: Record<Tone, string> = {
  plain: "border-border text-foreground",
  host: "border-primary bg-primary/15 text-foreground",
  wait: "border-amber-600 text-amber-700 dark:text-amber-400",
  bad: "border-dashed border-red-600 text-red-700 dark:text-red-400",
};

export default function SimulateIoOrderViz() {
  return (
    <SceneShell
      eyebrow="호스트의 접근 순서"
      title="memcpy가 대기보다 앞서면 무엇이 달라질까?"
      description="반복 한 번의 코드를 위에서 아래로 읽는다. SIMULATE_IO는 입출력 시간을 흉내 내는 옵션으로 원문에서는 꺼 뒀다. 점선은 호스트가 완료 확인 전에 접근하는 경우다."
      ariaLabel="SIMULATE_IO 옵션에 따른 반복 순서와 다른 프로그램에서 버퍼를 다시 쓸 때 필요한 순서"
      scenes={SCENES}
      render={(index) => (
        <ol className="space-y-1">
          {SCENES[index].steps.map(([text, tone], step) => (
            <li key={text} className={`flex items-baseline gap-2 rounded border px-3 py-1 text-sm ${TONE[tone]}`}>
              <span className="font-mono text-xs text-muted-foreground">{step + 1}</span>
              <span className="min-w-0 break-words font-mono text-xs sm:text-sm">{text}</span>
            </li>
          ))}
        </ol>
      )}
    />
  );
}
