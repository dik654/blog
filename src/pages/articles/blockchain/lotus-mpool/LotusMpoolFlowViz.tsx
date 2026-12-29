import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = ["M9 도착", "M7 도착", "M8 도착", "fee 계산", "budget 선택", "head apply", "reorg"] as const;

const SCENES = [
  {
    title: "nonce 9가 먼저 와도 접수와 실행 가능은 다르다",
    detail: "head H에서 Alice의 actor nonce는 7이다. M9는 허용된 gap 안이면 보관되지만, 7·8 없이 블록에서 먼저 실행될 수는 없다.",
    pending: "M9 · gap 뒤 대기",
    executable: "없음 · expected 7",
    candidate: "없음",
    head: "H · actor nonce 7",
    receipt: "admitted @ H, not executable",
  },
  {
    title: "M7이 오면 actor nonce부터 이어지는 첫 묶음이 생긴다",
    detail: "M7은 현재 state nonce와 맞는다. M9의 premium이 높아도 M8이 없으니 실행 가능한 chain은 아직 M7 하나다.",
    pending: "M7 · M9",
    executable: "M7",
    candidate: "M7",
    head: "H · actor nonce 7",
    receipt: "contiguous prefix [7]",
  },
  {
    title: "M8이 gap을 메우면 M7→M8→M9가 한 chain이 된다",
    detail: "sender별 nonce는 정확히 1씩 늘어야 한다. 선택 과정은 M9를 값비싼 메시지 하나로 따로 보지 않고, 앞의 두 메시지에 기대는 chain으로 본다.",
    pending: "M7 · M8 · M9",
    executable: "M7 → M8 → M9",
    candidate: "package 7–9",
    head: "H · actor nonce 7",
    receipt: "contiguous prefix [7,8,9]",
  },
  {
    title: "base fee를 낸 뒤 실제로 남는 폭을 계산한다",
    detail: "예제 M7은 premium 3, fee cap 12, base fee 10이다. effective premium은 min(3, 12−10)=2이고, head가 바뀌면 다시 계산한다.",
    pending: "M7 · M8 · M9",
    executable: "chain별 gas reward·performance",
    candidate: "M7 p_eff=2",
    head: "H · base fee 10",
    receipt: "fee context @ H",
  },
  {
    title: "블록 예산 안에서 nonce 순서를 지키며 자른다",
    detail: "예제의 gas·메시지 예산에는 M7·M8만 들어간다. M9만 골라 순서를 뒤집지 않고, 뒤에 딸린 메시지는 다음 블록 후보로 남긴다.",
    pending: "M7 · M8 · M9",
    executable: "M7 → M8 → M9",
    candidate: "M7 · M8",
    head: "H · selection base",
    receipt: "budget-valid block candidate",
  },
  {
    title: "새 head H′에 적용된 M7·M8은 pending에서 뺀다",
    detail: "actor nonce는 9가 되고 M9가 다음 실행 후보다. 접수했다고 블록 포함이 미리 보장된 것은 아니었고, head가 바뀌면서 상태가 정해졌다.",
    pending: "M9",
    executable: "M9",
    candidate: "다음 block 후보",
    head: "H′ · actor nonce 9",
    receipt: "applied M7·M8 removed",
  },
  {
    title: "H′가 취소되면 M7·M8을 돌려놓고 다시 검사한다",
    detail: "되돌아온 메시지를 무조건 복사하지 않는다. 새 actor nonce·잔액·base fee와 정책으로 다시 검사해 낡거나 무효인 항목을 걸러 낸다.",
    pending: "M7 · M8 · M9 재검사",
    executable: "새 head 결과에 따름",
    candidate: "이전 candidate 폐기",
    head: "H″ · reorg target",
    receipt: "reconciled pending set",
  },
] as const;

const NOTES = SCENES.map((scene, index) => `${LABELS[index]}. ${scene.title} ${scene.detail} 이 장면의 확인 기록: ${scene.receipt}`);

export function LotusMpoolFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });
  const scene = SCENES[scenes.active];

  return <VizFrame
    eyebrow="Alice · head H · actor nonce 7"
    title="head가 바뀌면 실행 가능한 메시지도 바뀐다"
    description="nonce 9가 먼저 온 뒤 7·8이 gap을 메우고, head 적용과 되돌림(reorg)이 pending set을 바꾸는 과정이다."
    note="gap·RBF(수수료 교체)·queue 한도는 판본을 고정한 Lotus 설정과 local/untrusted 경로에 따라 다르다. 예제가 보이는 것은 실행 순서와 head에 대한 의존이다."
    documentFlow
    canvasClassName="p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="Lotus message pool nonce와 reorg 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage className="space-y-4">
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
            {LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-[9px] font-black ${index === scenes.active ? "border-primary bg-primary/10" : index < scenes.active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
          </div>
          <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.4fr)_minmax(13rem,0.6fr)]">
            <div className="bg-background p-4 sm:p-5"><p className="text-[10px] font-black text-primary">현재 변화 · {LABELS[scenes.active]}</p><h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">{scene.title}</h4><p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p></div>
            <div className="bg-background p-4 sm:p-5"><p className="text-[9px] font-bold text-muted-foreground">현재 확인 기록</p><p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">{scene.receipt}</p><p className="mt-4 text-[9px] leading-5 text-muted-foreground">이 기록은 consensus inclusion이나 finality를 증명하지 않는다.</p></div>
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {[["pending", scene.pending], ["실행 가능", scene.executable], ["block 후보", scene.candidate], ["판단 head", scene.head]].map(([label, value], index) => <article key={label} className={`min-w-0 border bg-background p-3 ${index === 3 ? "border-primary/60" : "border-border"}`}><p className="text-[9px] font-bold text-muted-foreground">{label}</p><p className="mt-2 break-keep font-mono text-[10px] font-black leading-5 sm:text-xs">{value}</p></article>)}
          </div>
          <div className="flex gap-1" aria-hidden="true">{LABELS.map((label, index) => <span key={label} className={`h-1.5 flex-1 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />)}</div>
        </div>
        <AnimatedSceneControls {...scenes} labels={LABELS} controlLabels={LABELS} playLabel="Mpool nonce·reorg 경로 재생" compact />
      </div>
      <StaticSceneList labels={LABELS} notes={NOTES} />
    </div>
  </VizFrame>;
}

const ADMISSION_LABELS = ["메시지", "head", "검사", "기록"] as const;
const ADMISSION_CHECKS = ["서명·CID", "nonce", "잔액", "network", "local policy"] as const;
const ADMISSION_SCENES = [
  {
    title: "Alice가 서명한 메시지 M7을 식별한다",
    detail: "From, To, nonce 7, value, gas fields, method parameters와 signature가 message CID에 들어간다.",
    context: "아직 읽지 않음",
    receipt: "생성 전",
    checks: ["확인", "대기", "대기", "대기", "대기"],
  },
  {
    title: "판단에 쓸 heaviest head H를 고정한다",
    detail: "H의 tipset key와 높이에서 actor nonce 7, 잔액, base fee, network version을 읽는다.",
    context: "H · height h · actor nonce 7",
    receipt: "context 고정",
    checks: ["확인", "대기", "대기", "대기", "대기"],
  },
  {
    title: "M7을 H의 actor 상태와 현재 정책으로 검사한다",
    detail: "서명과 CID에서 멈추지 않고 nonce, 필요한 금액, network 규칙, 중복과 교체 정책까지 확인한다.",
    context: "H · network NV · policy P",
    receipt: "검사 결과 수집",
    checks: ["통과", "통과", "통과", "통과", "통과"],
  },
  {
    title: "메시지·head·정책을 묶어 접수 기록 A를 남긴다",
    detail: "message CID가 같아도 H나 노드 정책이 달라지면 A가 달라진다. A는 블록 포함의 증명이 아니다.",
    context: "H · NV · P 고정",
    receipt: "A = H(Cmsg | KH | h | NV | P)",
    checks: ["통과", "통과", "통과", "통과", "통과"],
  },
] as const;
const ADMISSION_NOTES = ADMISSION_SCENES.map(
  (scene, index) => `${index + 1}. ${scene.title} ${scene.detail} 확인 기록: ${scene.receipt}`,
);

export function MpoolAdmissionViz() {
  const scenes = useAnimatedScenes(ADMISSION_SCENES.length, 7200, { loop: false });
  const scene = ADMISSION_SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="M7 · head H"
      title="접수 판단에는 메시지와 그때의 head가 필요하다"
      description="서명한 메시지가 같아도 actor 상태와 network, 노드 정책이 달라지면 결과가 달라진다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Lotus mpool admission 문맥 장면 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div className="border border-border bg-background p-4">
            <h4 className="break-keep text-sm font-black leading-6 sm:text-base">{scene.title}</h4>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border p-px">
            <div className="bg-background p-3 sm:p-4">
              <p className="text-[9px] font-bold text-muted-foreground">signed message</p>
              <p className="mt-2 font-mono text-xs font-black">Alice · nonce 7 · CID Cmsg</p>
            </div>
            <div className="bg-background p-3 sm:p-4">
              <p className="text-[9px] font-bold text-muted-foreground">판단 문맥</p>
              <p className="mt-2 break-keep font-mono text-xs font-black leading-5">{scene.context}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
            {ADMISSION_CHECKS.map((check, index) => (
              <div
                key={check}
                className={`border p-2.5 ${
                  scene.checks[index] === "통과"
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background"
                }`}
              >
                <p className="break-keep text-[9px] font-bold leading-4 text-muted-foreground">{check}</p>
                <p className="mt-2 text-[10px] font-black">{scene.checks[index]}</p>
              </div>
            ))}
          </div>
          <div className="border border-primary/60 bg-background p-3">
            <p className="text-[9px] font-bold text-muted-foreground">현재 확인 기록</p>
            <p className="mt-2 break-keep font-mono text-xs font-black text-primary [overflow-wrap:normal]">
              {scene.receipt}
            </p>
          </div>
          <AnimatedSceneControls
            {...scenes}
            labels={ADMISSION_LABELS}
            playLabel="Mpool 접수 판단 재생"
            compact
          />
        </div>
        <StaticSceneList labels={ADMISSION_LABELS} notes={ADMISSION_NOTES} />
      </div>
    </VizFrame>
  );
}

const NONCE_LABELS = ["M9", "M7", "M8", "budget"] as const;
const NONCE_SCENES = [
  {
    title: "nonce 9만 도착해 앞의 빈 번호를 기다린다",
    detail: "M9는 pending에 보관될 수는 있어도, 7부터 이어지는 실행 가능 묶음에는 들지 못한다.",
    states: ["비어 있음", "비어 있음", "대기"],
    executable: "없음 · expected 7",
    selected: "없음",
  },
  {
    title: "M7이 도착해 처음으로 실행 가능한 묶음이 생긴다",
    detail: "M9의 fee가 높아도 M8이 없어서 M7까지만 실행할 수 있다.",
    states: ["실행 가능", "비어 있음", "gap 뒤 대기"],
    executable: "M7",
    selected: "M7",
  },
  {
    title: "M8이 gap을 메워 7→8→9가 한 chain이 된다",
    detail: "선택 과정은 sender의 actor nonce부터 정확히 1씩 이어지는 앞부분을 만든다.",
    states: ["실행 가능", "실행 가능", "실행 가능"],
    executable: "M7 → M8 → M9",
    selected: "package 7–9",
  },
  {
    title: "블록 예산이 모자라면 뒤쪽 메시지를 남긴다",
    detail: "예제에서는 M7과 M8만 고른다. M9를 따로 앞세워 nonce 순서를 뒤집는 일은 없다.",
    states: ["선택", "선택", "다음 block"],
    executable: "M7 → M8 → M9",
    selected: "M7 · M8",
  },
] as const;
const NONCE_NOTES = NONCE_SCENES.map(
  (scene, index) => `${index + 1}. ${scene.title} ${scene.detail} 실행 가능한 prefix: ${scene.executable}`,
);

export function NoncePackageViz() {
  const scenes = useAnimatedScenes(NONCE_SCENES.length, 7000, { loop: false });
  const scene = NONCE_SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="Alice · actor nonce 7"
      title="nonce가 끊기지 않은 앞부분만 실행된다"
      description="먼저 도착했거나 fee가 높다고 sender의 nonce 순서를 건너뛰지는 못한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Lotus mpool nonce package 장면 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div className="border border-border bg-background p-4">
            <h4 className="break-keep text-sm font-black leading-6 sm:text-base">{scene.title}</h4>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[7, 8, 9].map((nonce, index) => (
              <div
                key={nonce}
                className={`border p-3 ${
                  scene.states[index] === "선택" || scene.states[index] === "실행 가능"
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background"
                }`}
              >
                <p className="font-mono text-lg font-black">M{nonce}</p>
                <p className="mt-3 break-keep text-[10px] font-bold leading-4 text-muted-foreground">
                  {scene.states[index]}
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="border border-foreground/30 bg-background p-3">
              <p className="text-[9px] font-bold text-muted-foreground">실행 가능한 prefix</p>
              <p className="mt-2 break-keep font-mono text-xs font-black">{scene.executable}</p>
            </div>
            <div className="border border-primary/60 bg-background p-3">
              <p className="text-[9px] font-bold text-muted-foreground">현재 block 후보</p>
              <p className="mt-2 break-keep font-mono text-xs font-black text-primary">{scene.selected}</p>
            </div>
          </div>
          <AnimatedSceneControls
            {...scenes}
            labels={NONCE_LABELS}
            playLabel="Nonce package 변화 재생"
            compact
          />
        </div>
        <StaticSceneList labels={NONCE_LABELS} notes={NONCE_NOTES} />
      </div>
    </VizFrame>
  );
}

const GAS_LABELS = ["입력", "남는 폭", "유효 값", "비교 점수"] as const;
const GAS_SCENES = [
  {
    title: "M7은 premium 3, fee cap 12, base fee는 10이다",
    detail: "premium과 fee cap은 M7이 제시했고 base fee는 head H의 값이다. 셋 다 gas당 가격이며, premium과 fee cap은 서로 다른 제한을 나타낸다.",
    expression: "p=3 · f=12 · b=10",
    result: "계산 전",
    active: 0,
  },
  {
    title: "fee cap에서 base fee를 내고 남는 폭을 구한다",
    detail: "12−10=2이므로 sender가 premium에 실제로 쓸 수 있는 폭은 gas당 최대 2다.",
    expression: "max(f−b, 0) = max(12−10, 0)",
    result: "2",
    active: 1,
  },
  {
    title: "제시한 premium과 남는 폭 중 작은 값을 고른다",
    detail: "premium을 3이라고 적어도 fee cap에 남는 폭이 2라서 effective premium은 2다.",
    expression: "p_eff = min(3, 2)",
    result: "2",
    active: 2,
  },
  {
    title: "effective premium에 GasLimit을 곱해 비교한다",
    detail: "묶음을 고르는 시점의 비교 값이다. 실제 gas 사용량이나 블록 포함을 보장하지 않는다.",
    expression: "R = p_eff × G",
    result: "2 × G",
    active: 3,
  },
] as const;
const GAS_NOTES = GAS_SCENES.map(
  (scene, index) => `${index + 1}. ${scene.title} ${scene.detail} 계산 결과: ${scene.result}`,
);

export function GasContextViz() {
  const scenes = useAnimatedScenes(GAS_SCENES.length, 7000, { loop: false });
  const scene = GAS_SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="M7 · head H"
      title="premium 3이 그대로 우선순위 3은 아니다"
      description="fee cap에서 base fee를 빼고 남는 폭을 먼저 구한 뒤 effective premium을 정한다."
      note="head가 바뀌면 base fee와 actor 상태가 달라질 수 있어 같은 순서로 다시 계산한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Lotus mpool gas context 계산 장면 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div className="border border-border bg-background p-4">
            <h4 className="break-keep text-sm font-black leading-6 sm:text-base">{scene.title}</h4>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["GasPremium p", "3"],
              ["GasFeeCap f", "12"],
              ["Base fee b", "10"],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={`border p-3 ${scene.active === 0 || index > 0 ? "border-border" : "border-foreground/30"}`}
              >
                <p className="break-keep text-[9px] font-bold leading-4 text-muted-foreground">{label}</p>
                <p className="mt-2 font-mono text-xl font-black">{value}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-px bg-border p-px sm:grid-cols-[minmax(0,1fr)_8rem]">
            <div className="bg-background p-4">
              <p className="text-[9px] font-bold text-muted-foreground">현재 계산</p>
              <p className="mt-2 break-keep font-mono text-xs font-black leading-5 [overflow-wrap:normal]">
                {scene.expression}
              </p>
            </div>
            <div className="bg-primary/5 p-4 text-right">
              <p className="text-[9px] font-bold text-muted-foreground">결과</p>
              <p className="mt-2 font-mono text-lg font-black text-primary">{scene.result}</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {GAS_LABELS.map((label, index) => (
              <div
                key={label}
                className={`border px-1 py-2 text-center text-[9px] font-black ${
                  index === scenes.active
                    ? "border-primary bg-primary/5"
                    : index < scenes.active
                      ? "border-foreground/30"
                      : "border-border text-muted-foreground"
                }`}
              >
                {label}
              </div>
            ))}
          </div>
          <AnimatedSceneControls
            {...scenes}
            labels={GAS_LABELS}
            playLabel="Gas 계산 재생"
            compact
          />
        </div>
        <StaticSceneList labels={GAS_LABELS} notes={GAS_NOTES} />
      </div>
    </VizFrame>
  );
}

const RECOVERY_LABELS = ["apply", "revert", "재검사", "restart", "판단"] as const;
const RECOVERY_GATES = ["반영", "복원", "nonce", "잔액", "gas", "일치"] as const;
const RECOVERY_SCENES = [
  {
    title: "head H′에 적용된 M7과 M8을 pending에서 뺀다",
    detail: "actor nonce는 9가 되고 M9가 다음 실행 후보가 된다.",
    head: "H′ · nonce 9",
    pending: "M9",
    action: "M7·M8 제거",
    passed: 1,
  },
  {
    title: "H′가 취소되면 M7과 M8을 후보로 되돌린다",
    detail: "되돌린 메시지를 곧바로 믿지 않고 새 head H″의 문맥으로 넘긴다.",
    head: "H″ · reorg target",
    pending: "M7 · M8 · M9 후보",
    action: "복원 후 보류",
    passed: 2,
  },
  {
    title: "새 nonce·잔액·base fee·정책으로 다시 검사한다",
    detail: "더는 유효하지 않은 낡은 항목은 버리고 nonce chain과 gas 값의 문맥을 다시 만든다.",
    head: "H″ · 새 상태",
    pending: "유효한 message만",
    action: "재검사·재구성",
    passed: 4,
  },
  {
    title: "재시작하면 journal을 현재 head와 대조한다",
    detail: "중복과 누락을 찾는다. 복구한 노드 상태를 그대로 쓰지 않고 현재 head에서 다시 맞아떨어지는지 확인한다.",
    head: "restart @ H″",
    pending: "복구 후 재검사",
    action: "중복·누락 확인",
    passed: 5,
  },
  {
    title: "새 head의 검사를 통과한 항목만 남긴다",
    detail: "되돌아온 메시지와 journal 항목도 nonce, 잔액, gas, policy 가운데 하나라도 어긋나면 pending set의 실행 후보에서 빠진다.",
    head: "H″ · 검증 완료",
    pending: "일관된 pending set",
    action: "P_new 확정",
    passed: 6,
  },
] as const;
const RECOVERY_NOTES = RECOVERY_SCENES.map(
  (scene, index) => `${index + 1}. ${scene.title} ${scene.detail} 다음 행동: ${scene.action}`,
);

export function MpoolRecoveryViz() {
  const scenes = useAnimatedScenes(RECOVERY_SCENES.length, 7400, { loop: false });
  const scene = RECOVERY_SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="Head apply → revert → restart"
      title="되돌린 메시지는 새 head에서 다시 검사한다"
      description="pending set을 베끼지 않고 actor 상태와 정책에 다시 맞춰 가는지 확인한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Lotus mpool head 변경과 복구 장면 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div className="border border-border bg-background p-4">
            <h4 className="break-keep text-sm font-black leading-6 sm:text-base">{scene.title}</h4>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
          </div>
          <div className="grid grid-cols-3 gap-px bg-border p-px">
            {[
              ["현재 head", scene.head],
              ["pending", scene.pending],
              ["다음 행동", scene.action],
            ].map(([label, value]) => (
              <div key={label} className="bg-background p-3">
                <p className="text-[9px] font-bold text-muted-foreground">{label}</p>
                <p className="mt-2 break-keep font-mono text-[10px] font-black leading-5">{value}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {RECOVERY_GATES.map((gate, index) => (
              <div
                key={gate}
                className={`border p-2.5 text-center ${
                  index < scene.passed
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background text-muted-foreground"
                }`}
              >
                <p className="text-[9px] font-black">{gate}</p>
                <p className="mt-2 text-[9px] font-bold">{index < scene.passed ? "확인" : "대기"}</p>
              </div>
            ))}
          </div>
          <AnimatedSceneControls
            {...scenes}
            labels={RECOVERY_LABELS}
            playLabel="Mpool 복구 경로 재생"
            compact
          />
        </div>
        <StaticSceneList labels={RECOVERY_LABELS} notes={RECOVERY_NOTES} />
      </div>
    </VizFrame>
  );
}
