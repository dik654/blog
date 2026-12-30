import SceneShell from "./SceneShell";

/**
 * 본문 대응: #identity-key — KMS가 먼저 appraisal을 통과시킨 뒤
 * K_app = HKDF(K_root, app_id ‖ purpose ‖ e)를 파생한다.
 * context 칸 하나가 바뀌면 다른 key, 같으면 같은 key, gate에서 막히면 지급 0.
 * 실패 장면은 #release-gate 표의 "Compose/image hash drift" 행을 쓴다.
 */
type Gate = "pass" | "app-fail";

interface KeyScene {
  label: string;
  summary: string;
  note: string;
  instance: string;
  gate: Gate;
  context: readonly [string, string, string];
  changed: number;
  key: string;
  compare: string;
}

const SCENES: readonly KeyScene[] = [
  {
    label: "첫 가상 머신",
    summary: "급여 앱 · 저장용 · e1 → 키 A",
    note: "키 관리 서비스는 보고서가 이번 요청에 대한 것인지 확인하고 신뢰 기반과 앱의 측정값을 검사한다. 이 예에서는 가상 머신 1번의 저장용 키를 A라고 부른다. A는 실제 키 값이 아니다.",
    instance: "급여 앱 1번",
    gate: "pass",
    context: ["payroll", "disk", "e1"],
    changed: -1,
    key: "키 A",
    compare: "기준 키",
  },
  {
    label: "가상 머신만 교체",
    summary: "같은 세 항목 → 키 A",
    note: "이전이 허용됐다고 가정한다. 같은 루트 키 아래에서 앱, 용도, 세대가 모두 같다. 이 모형에서는 가상 머신 번호를 입력에 넣지 않으므로 같은 키 A를 얻는다.",
    instance: "급여 앱 2번",
    gate: "pass",
    context: ["payroll", "disk", "e1"],
    changed: -1,
    key: "키 A",
    compare: "기준과 같음",
  },
  {
    label: "용도만 변경",
    summary: "급여 앱 · 통신용 · e1 → 키 B",
    note: "같은 급여 앱이 이번에는 TLS 통신용 키를 요청한다. 용도가 달라졌으므로 허가를 받으면 키 B를 얻는다. 지급할 수 없을 때 저장용 키로 대신하지 않는다.",
    instance: "급여 앱 2번",
    gate: "pass",
    context: ["payroll", "TLS", "e1"],
    changed: 1,
    key: "키 B",
    compare: "용도가 다름",
  },
  {
    label: "기준에서 세대만 변경",
    summary: "급여 앱 · 저장용 · e2 → 키 C",
    note: "용도를 다시 저장용으로 두고 처음과 비교한다. 키 세대가 e1에서 e2로 바뀌어 이번에는 키 C를 얻는다. 세대를 올리는 시점은 교체 정책이 정한다.",
    instance: "급여 앱 2번",
    gate: "pass",
    context: ["payroll", "disk", "e2"],
    changed: 2,
    key: "키 C",
    compare: "세대가 다름",
  },
  {
    label: "이미지가 다를 때",
    summary: "측정값 불일치 → 지급 0건",
    note: "보고서가 유효해도 이미지가 배포 명세와 맞지 않는다. 키 관리 서비스는 키를 만들기 전에 요청을 거절한다. 확인하지 않은 항목은 줄표로 표시한다.",
    instance: "이미지가 바뀐 앱",
    gate: "app-fail",
    context: ["—", "—", "—"],
    changed: -1,
    key: "지급 없음",
    compare: "0건",
  },
];

const CHECKS = ["보고서 시점", "신뢰 기반", "앱과 운영체제", "허용 목록"] as const;
const SLOT_NAMES = ["앱", "용도", "세대"] as const;

function Arrow({ label }: { label: string }) {
  return (
    <div aria-hidden className="flex items-center justify-center gap-2 py-1 text-xs text-muted-foreground">
      <span>↓</span>
      <span>{label}</span>
    </div>
  );
}

export default function KeyContextViz() {
  return (
    <SceneShell
      eyebrow="앱에 쓸 키를 만드는 예"
      title="어떤 값을 바꾸면 저장용 키가 달라질까?"
      description="이 예에서는 키 관리 서비스가 지급을 허가한 뒤 루트 키를 바탕으로 앱에 쓸 키를 만든다. 급여 앱(payroll)의 저장용 키(disk)와 통신용 키(TLS)를 첫 장면의 세 항목과 비교한다."
      ariaLabel="키 지급 여부와 앱, 용도, 세대의 변화에 따른 다섯 가지 결과"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const passed = scene.gate === "pass";
        return (
          <div className="mx-auto min-w-0 max-w-2xl">
            <div className="grid grid-cols-2 gap-2">
              <div className="min-w-0 rounded-lg border border-border px-3 py-2 text-[14px] leading-5">
                <span className="block font-semibold text-muted-foreground">요청한 곳</span>
                <span className="mt-1 block font-mono font-bold">{scene.instance}</span>
              </div>
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-[14px] leading-5 ${passed ? "border-border" : "border-red-600"}`}>
                <span className="block font-semibold text-muted-foreground">지급 전 검사</span>
                <ul className="mt-1 space-y-0.5">
                  {CHECKS.map((check, index) => {
                    const fail = !passed && index === 2;
                    const unjudged = !passed && index > 2;
                    return (
                      <li
                        key={check}
                        className={fail ? "font-bold text-red-700 dark:text-red-400" : unjudged ? "text-muted-foreground" : ""}
                      >
                        {fail ? "✗" : unjudged ? "–" : "✓"} {check}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <Arrow label={passed ? "검사 통과" : "지급 거절"} />
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-[14px] leading-5 ${passed ? "border-border" : "border-dashed border-border/60"}`}>
                <span className="block font-semibold text-muted-foreground">HKDF(K_root, c)</span>
                <div className="mt-1 grid min-w-0 grid-cols-3 gap-1">
                  {SLOT_NAMES.map((name, index) => {
                    const changed = scene.changed === index;
                    return (
                      <div
                        key={name}
                        className={`min-w-0 rounded border px-0.5 py-1 text-center ${
                          changed ? "border-amber-600 font-bold text-amber-800 dark:text-amber-300" : "border-border"
                        }`}
                      >
                        <span className="block text-[14px] text-muted-foreground">{name}</span>
                        <span className="block font-mono text-[14px]">{scene.context[index]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-[14px] leading-5 ${passed ? "border-blue-600" : "border-red-600"}`}>
                <span className="block font-semibold text-muted-foreground">K_app</span>
                <span className="mt-1 block font-mono text-sm font-bold">{scene.key}</span>
                <span className="block text-muted-foreground">{scene.compare}</span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
