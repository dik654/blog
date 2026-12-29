import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #jit-specialization — autotune 장부(key별 best)와 JIT 장부(variant binary)는 다른 장부입니다.
 * Config 6개, shape 2개: 평가는 6개씩 두 차례. 속성이 같으면 두 번째 새 컴파일 0, 다르면 일부 또는 전부.
 * 같은 key가 다시 오면 평가 0, 컴파일 0.
 */
type Binary = "empty" | "new" | "reuse" | "kept" | "maybe";

interface LedgerScene extends ShellScene {
  bestA: "empty" | "busy" | "kept";
  bestB: "empty" | "busy" | "kept";
  first: Binary;
  second: Binary;
}

const SCENES: readonly LedgerScene[] = [
  { label: "첫 입력 모양", summary: "평가 6건 · 새 컴파일 6건", note: "처음 보는 키라 설정 여섯 개를 전부 시험한다. JIT 캐시가 비어 있어 실행 파일도 여섯 개를 새로 만든다고 가정한다.", bestA: "busy", bestB: "empty", first: "new", second: "empty" },
  { label: "둘째 입력의 속성이 같다면", summary: "평가 6건 · 새 컴파일 0건", note: "여섯 개를 다시 평가해도 자료형과 실행 인수의 속성이 같으면 앞의 실행 파일을 다시 쓸 수 있다. 두 입력에 평가 12건, 컴파일 6건이다.", bestA: "kept", bestB: "busy", first: "reuse", second: "empty" },
  { label: "둘째 입력의 속성이 다르면", summary: "평가 6건 · 일부 또는 전부 컴파일", note: "속성이 달라지면 일부나 전부를 새로 만든다. 실제로 몇 종류를 만들었는지는 캐시 키로 센다.", bestA: "kept", bestB: "busy", first: "kept", second: "maybe" },
  { label: "같은 키로 다시 요청", summary: "평가 0건 · 새 컴파일 0건", note: "기억한 설정을 바로 쓴다. 오른쪽은 속성이 같았던 예다. 첫 컴파일, 첫 탐색, 준비된 코드의 실행 시간을 따로 잰다.", bestA: "kept", bestB: "kept", first: "kept", second: "empty" },
];

const BEST_TEXT = { empty: "비어 있음", busy: "6개 평가 중", kept: "설정 저장" };
const BINARY: Record<Binary, { background: string; borderColor: string; text: string; dashed: boolean }> = {
  empty: { background: "transparent", borderColor: "#94a3b866", text: "", dashed: true },
  new: { background: "#d9770633", borderColor: "#d97706", text: "새로", dashed: false },
  reuse: { background: "#2563eb2e", borderColor: "#2563eb", text: "재사용", dashed: false },
  kept: { background: "#94a3b81f", borderColor: "#94a3b8", text: "보관", dashed: false },
  maybe: { background: "#d9770614", borderColor: "#d97706", text: "?", dashed: true },
};

function BestRow({ name, state }: { name: string; state: "empty" | "busy" | "kept" }) {
  return (
    <p className={`flex min-w-0 flex-col gap-0.5 rounded-sm border px-1.5 py-1 text-[11px] leading-4 sm:text-xs ${state === "busy" ? "border-[#d97706] font-bold" : state === "kept" ? "border-[#2563eb]" : "border-dashed border-border text-muted-foreground"}`}>
      <span className="font-mono">{name}</span>
      <span>{BEST_TEXT[state]}</span>
    </p>
  );
}

function BinaryRow({ name, state }: { name: string; state: Binary }) {
  const look = BINARY[state];
  return (
    <div className="grid min-w-0 grid-cols-[3rem_minmax(0,1fr)] items-center gap-1.5 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
      <p className="text-[11px] leading-4 text-muted-foreground">{name}</p>
      <div className="grid min-w-0 grid-cols-6 gap-0.5 sm:gap-1">
        {[1, 2, 3, 4, 5, 6].map((id) => (
          <span key={id} className="flex h-10 min-w-0 flex-col items-center justify-center rounded-sm border text-center font-mono text-[10px] leading-3" style={{ background: look.background, borderColor: look.borderColor, borderStyle: look.dashed ? "dashed" : "solid" }}>
            <span>c{id}</span>
            <span className="mt-0.5 block text-[9px] sm:text-[10px]">{look.text || "−"}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TwoLedgersViz() {
  return (
    <SceneShell
      eyebrow="두 장부"
      title="실행 설정을 찾는 곳과 컴파일한 코드를 찾는 곳이 다르다"
      description="자동 조정은 키마다 가장 빨랐던 설정을 기억한다. JIT 캐시의 c1부터 c6까지는 설정 여섯 개로 만든 실행 파일이다. 각 줄은 자료형과 실행 인수의 속성 조합이다."
      note="한 번 평가할 때도 예열과 반복 측정을 거친다. 실제 실행 횟수는 더 많다."
      ariaLabel="입력 모양이 바뀌면 자동 조정 결과와 컴파일한 코드가 각각 어떻게 달라지는지 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 gap-2.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold">자동 조정 · 키는 (M, N, K)</p>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-1">
                  <BestRow name="키 ①" state={scene.bestA} />
                  <BestRow name="키 ②" state={scene.bestB} />
                </div>
              </div>
              <div className="min-w-0 space-y-2">
                <p className="text-xs font-bold">JIT 캐시 · 한 칸에 키 하나</p>
                <BinaryRow name="속성 ①" state={scene.first} />
                <BinaryRow name="속성 ②" state={scene.second} />
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
