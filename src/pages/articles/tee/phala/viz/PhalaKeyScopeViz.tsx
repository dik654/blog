import SceneShell from "./PhalaSceneShell";

/**
 * 본문 대응: #identity-key — K = KDF(S_e, worker ‖ contract ‖ purpose).
 * 같은 worker가 여러 contract를 실행해도 context 한 칸이 다르면 다른 key가 나오고,
 * epoch가 바뀌면 old epoch 요청에 같은 key를 주지 않으며,
 * 03절 표의 "Unregistered or stale worker"는 key 분배 자체를 거부한다.
 */
interface KeyScene {
  label: string;
  summary: string;
  note: string;
  epoch: string;
  worker: string;
  gate: "pass" | "deny";
  context: readonly [string, string, string];
  changed: number;
  key: string;
  compare: string;
}

const SCENES: readonly KeyScene[] = [
  {
    label: "기준",
    summary: "W1 ‖ payroll ‖ state → 키 A",
    note: "등록한 작업자 W1이 급여 계약(payroll)의 상태 저장용 키를 받는다. W1과 키 A, 에포크 번호는 예시로 정한 이름과 값이다. 작업자와 계약, 용도 세 칸을 순서와 길이가 분명하게 이어 붙인 값이 c다.",
    epoch: "S_e1",
    worker: "W1 · 등록",
    gate: "pass",
    context: ["W1", "payroll", "state"],
    changed: -1,
    key: "키 A",
    compare: "기준 키",
  },
  {
    label: "다른 계약",
    summary: "W1 ‖ contract B ‖ state → 키 B",
    note: "작업자 W1이 다른 계약 B를 실행한다고 가정한다. 같은 작업자라도 호출할 계약이 달라지면 그 계약에 쓸 키도 달라진다.",
    epoch: "S_e1",
    worker: "W1 · 등록",
    gate: "pass",
    context: ["W1", "contract B", "state"],
    changed: 1,
    key: "키 B",
    compare: "기준과 다름",
  },
  {
    label: "다른 용도",
    summary: "W1 ‖ payroll ‖ channel → 키 C",
    note: "용도(purpose)는 상태 저장(state)과 통신 채널(channel), 서명(signing)처럼 키를 어디에 쓸지 나타낸다. 급여 계약이 같아도 용도를 바꾸면 상태 저장용 키와 통신용 키가 따로 나온다.",
    epoch: "S_e1",
    worker: "W1 · 등록",
    gate: "pass",
    context: ["W1", "payroll", "channel"],
    changed: 2,
    key: "키 C",
    compare: "기준과 다름",
  },
  {
    label: "다음 에포크",
    summary: "새 비밀값 S_e2에서 키 D를 만든다",
    note: "세 칸이 모두 같아도 에포크의 비밀값이 달라지면 다른 키를 얻는다. 지난 에포크를 가리키는 요청에는 같은 키를 주지 않는다. 키를 다음 에포크로 옮기는 절차는 정책에 명시해야 한다.",
    epoch: "S_e2",
    worker: "W1 · 등록",
    gate: "pass",
    context: ["W1", "payroll", "state"],
    changed: 3,
    key: "키 D",
    compare: "지난 에포크에는 지급 안 함",
  },
  {
    label: "등록 정보 만료",
    summary: "작업자 등록 정보가 오래돼 키 지급이 0건이다",
    note: "03절 표에서 작업자를 등록하지 않았거나 등록 정보가 오래된 경우다. 키 분배와 계약 배정을 거부하므로 키를 만들지 않는다. 키 파생 함수(KDF)만으로 작업자의 손상이나 계약 코드의 오류까지 막을 수는 없다.",
    epoch: "S_e2",
    worker: "W1 · 만료",
    gate: "deny",
    context: ["—", "—", "—"],
    changed: -1,
    key: "지급 없음",
    compare: "키 분배 거부",
  },
];

const SLOT_NAMES = ["작업자", "계약", "용도"] as const;

export default function PhalaKeyScopeViz() {
  return (
    <SceneShell
      eyebrow="키의 사용 범위"
      title="작업자와 계약, 용도 중 한 칸만 달라져도 키가 달라진다"
      description="키 파생 함수(KDF)는 비밀값과 키를 사용할 조건을 받아 새 키를 만든다. 게이트키퍼가 관리하는 키 계층에서 에포크의 비밀값(S_e)을 가져온다. 작업자와 계약, 용도를 합친 값 c를 한 칸씩 바꾸며 어떤 키가 나오는지 비교한다."
      ariaLabel="작업자와 계약, 용도와 에포크에 따른 키의 차이와 등록 정보가 오래된 작업자의 요청을 거부하는 경우를 다섯 장면에서 비교한다"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const passed = scene.gate === "pass";
        return (
          <div className="mx-auto min-w-0 max-w-2xl">
            <div className="grid grid-cols-2 gap-2">
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-xs leading-5 ${scene.changed === 3 ? "border-amber-600" : "border-border"}`}>
                <span className="block font-semibold text-muted-foreground">에포크 비밀값</span>
                <span className="mt-1 block font-mono font-bold">{scene.epoch}</span>
              </div>
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-xs leading-5 ${passed ? "border-border" : "border-red-600"}`}>
                <span className="block font-semibold text-muted-foreground">요청한 작업자</span>
                <span className={`mt-1 block font-mono font-bold ${passed ? "" : "text-red-700 dark:text-red-400"}`}>{scene.worker}</span>
              </div>
            </div>
            <div aria-hidden className="flex items-center justify-center gap-2 py-1 text-xs text-muted-foreground">
              <span>↓</span>
              <span>{passed ? "등록부 확인 → 키 파생" : "거부 → 파생 없음"}</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-xs leading-5 ${passed ? "border-border" : "border-dashed border-border/60 opacity-50"}`}>
                <span className="block font-semibold text-muted-foreground">KDF({scene.epoch}, c)</span>
                <div className="mt-1 grid grid-cols-3 gap-1">
                  {SLOT_NAMES.map((name, index) => {
                    const changed = scene.changed === index;
                    return (
                      <div
                        key={name}
                        className={`min-w-0 rounded border px-0.5 py-1 text-center ${changed ? "border-amber-600 font-bold text-amber-800 dark:text-amber-300" : "border-border"}`}
                      >
                        <span className="block text-[11px] text-muted-foreground">{name}</span>
                        <span className="block break-all font-mono text-[11px] sm:text-xs">{scene.context[index]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className={`min-w-0 rounded-lg border px-3 py-2 text-xs leading-5 ${passed ? "border-blue-600" : "border-red-600"}`}>
                <span className="block font-semibold text-muted-foreground">K</span>
                <span className="mt-1 block font-mono text-sm font-bold">{scene.key}</span>
                <span className="block break-keep text-muted-foreground">{scene.compare}</span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
