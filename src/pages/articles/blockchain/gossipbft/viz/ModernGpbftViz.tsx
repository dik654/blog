import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const REQUEST_LABELS = ["전송", "검증", "79 · 부족", "94 · 통과", "PREPARE", "COMMIT", "DECIDE", "인증서"] as const;

const REQUEST_SCENES = [
  { title: "A가 QUALITY 메시지에 후보 체인 X를 넣어 보낸다", detail: "Gossip에 올렸다면 전송을 시작한 것이다. 다른 참여자가 받았는지, 합의가 이뤄졌는지는 따로 확인한다.", voters: ["A"], power: 45, active: 0, result: "전송 시작" },
  { title: "X를 받은 노드는 표를 세기 전에 검증부터 한다", detail: "네트워크 이름을 포함한 서명 도메인과 참여자, 투표권을 확인한다. 인스턴스와 라운드, 단계와 값, 추가 데이터와 서명, 앞선 투표의 근거(justification)도 검증한다.", voters: ["A"], power: 45, active: 1, result: "A의 QUALITY만 유효" },
  { title: "A와 B의 QUALITY 투표권을 더하면 45+34=79다", detail: "전체 투표권 120에서 강한 정족수는 ceil(2×120÷3)=80이다. 79라면 투표권이 1만큼 부족하다. 참여자 한 명의 표는 이보다 클 수 있다.", voters: ["A", "B"], power: 79, active: 2, result: "79/120 · 아직 부족" },
  { title: "D가 15를 보태 94가 되면 X가 후보 집합에 들어간다", detail: "같은 단계에서 같은 값에 투표한 서로 다른 참여자의 투표권만 더한다. 다른 단계에서 쓴 표나 한 참여자가 두 번 보낸 표는 더하지 않는다.", voters: ["A", "B", "D"], power: 94, active: 2, result: "94/120 · QUALITY 통과" },
  { title: "같은 X에 PREPARE 표로 강한 정족수를 다시 채운다", detail: "QUALITY의 94를 가져다 쓸 수는 없다. PREPARE의 새 서명 도메인에서 94를 다시 확인하면 다음 표를 보낼 근거가 생긴다.", voters: ["A", "B", "D"], power: 94, active: 3, result: "PREPARE 증거 생성" },
  { title: "PREPARE의 근거를 담은 COMMIT 표의 합이 94에 이른다", detail: "X에 대한 COMMIT 표가 강한 정족수를 채우면 DECIDE 단계로 간다. 이때 COMMIT 집계 결과를 근거로 붙인다.", voters: ["A", "B", "D"], power: 94, active: 4, result: "X를 DECIDE로 전달" },
  { title: "DECIDE 메시지도 따로 강한 정족수를 채운다", detail: "한 노드가 DECIDE를 보냈다고 함수가 끝나지는 않는다. 같은 X에 모인 DECIDE 투표권이 80 이상인지 확인해야 한다.", voters: ["A", "B", "D"], power: 94, active: 5, result: "DECIDE 94/120" },
  { title: "DECIDE 표가 강한 정족수를 채우면 X와 인증서를 반환한다", detail: "여기서 이 인스턴스의 합의 절차가 끝난다. 앱에서 실행하고 이후에 분기를 선택할 때 반영하는 일은 다음 계층이 맡는다.", voters: ["A", "B", "D"], power: 94, active: 6, result: "decision X + certificate" },
] as const;

const REQUEST_NOTES = REQUEST_LABELS.map((label, index) => `${label}. ${REQUEST_SCENES[index].title} ${REQUEST_SCENES[index].detail}`);
const PROVIDERS = [
  { name: "A", power: 45 },
  { name: "B", power: 34 },
  { name: "C", power: 26 },
  { name: "D", power: 15 },
] as const;
const PIPELINE = ["Gossip", "검증", "QUALITY", "PREPARE", "COMMIT", "DECIDE", "반환"] as const;

function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex h-7 shrink-0 items-center justify-center font-black text-primary sm:h-auto sm:w-7">
      <span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span>
    </div>
  );
}

export function GpbftRequestTraceViz() {
  const scenes = useAnimatedScenes(REQUEST_SCENES.length, 6500, { loop: false });
  const scene = REQUEST_SCENES[scenes.active];
  return (
    <VizFrame
      eyebrow="설명용 투표권 · A 45 · B 34 · C 26 · D 15 · 합계 120"
      title="단계마다 새 정족수를 확인하고 나서 결정을 내린다"
      description="후보 X를 Gossip으로 보낸 뒤 결정 인증서를 받을 때까지 여덟 장면을 따라간다."
      note="라운드 0에서 X가 충분한 지지를 받은 경우다. 실제로는 메시지가 뒤섞여 오거나 여러 번 오거나 늦을 수 있다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="GossiPBFT 후보가 전송부터 인증서까지 진행하는 여덟 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <div data-viz-scene-stage className="min-h-[49rem] sm:min-h-[27rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {REQUEST_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-black leading-7">{scene.title}</h4>
          <p className="mt-1 min-h-20 text-xs font-semibold leading-6 text-muted-foreground sm:min-h-12">{scene.detail}</p>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {PROVIDERS.map((provider) => {
              const selected = scene.voters.includes(provider.name as never);
              return <div key={provider.name} className={`border p-2 text-center ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground"}`}><p className="text-sm font-black">{provider.name}</p><p className="mt-1 text-[9px] font-bold">투표권 {provider.power}</p></div>;
            })}
          </div>

          <div className="mt-4 h-3 overflow-hidden border border-border bg-background">
            <div className={`h-full transition-[width] duration-500 ${scene.power >= 80 ? "bg-primary" : "bg-amber-500"}`} style={{ width: `${Math.min(100, scene.power / 1.2)}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] font-black">
            <span>현재 장면의 같은 단계·값: {scene.power}/120</span><span>기준 80</span>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-stretch">
            {PIPELINE.map((step, index) => (
              <div key={step} className="contents">
                <div className={`flex min-h-12 flex-1 items-center justify-center border px-2 py-3 text-center text-[10px] font-black ${index === scene.active ? "border-primary bg-primary text-primary-foreground" : index < scene.active ? "border-primary bg-primary/10" : "border-border bg-background text-muted-foreground"}`}>{step}</div>
                {index < PIPELINE.length - 1 && <FlowArrow />}
              </div>
            ))}
          </div>

          <div className="mt-5 border-2 border-primary bg-primary/10 p-4">
            <p className="text-[9px] font-black text-primary">이 장면에서만 말할 수 있는 결론</p>
            <p className="mt-1 break-keep text-sm font-black leading-6">{scene.result}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={REQUEST_LABELS} controlLabels={REQUEST_LABELS} playLabel="GossiPBFT 요청 경로 재생" compact />
      </div>
      <StaticSceneList labels={REQUEST_LABELS} notes={REQUEST_NOTES} />
    </VizFrame>
  );
}

const RECOVERY_LABELS = ["후보 확보", "PREPARE 막힘", "bottom", "다음 라운드", "Y 준비", "Y 확정", "종료"] as const;
const RECOVERY_SCENES = [
  { code: "proposal = longest_quality_prefix(input)", title: "라운드 0의 QUALITY 결과로 후보 X를 고른다", detail: "적어도 이전에 확정한 기준 체인은 후보로 남는다.", round: "r=0", phase: "QUALITY", value: "X", proof: "QUALITY(X)" },
  { code: "if !can_reach_strong_quorum(X): value = bottom", title: "PREPARE에서 X가 강한 정족수를 채울 수 없다고 판단한다", detail: "제한 시간이 지났다고 바로 X를 제외하지는 않는다. 지금까지 받은 표와 앞으로 받을 수 있는 표를 함께 본다.", round: "r=0", phase: "PREPARE", value: "⊥", proof: "X의 증거 없음" },
  { code: "broadcast COMMIT(bottom)", title: "이번에는 특정 후보를 결정하지 않겠다는 bottom 표를 보낸다", detail: "bottom은 이번 라운드에 특정 후보를 확정하지 않겠다는 표다. 빈 체인을 확정했다는 뜻은 아니다.", round: "r=0", phase: "COMMIT", value: "⊥", proof: "COMMIT(⊥) quorum" },
  { code: "round += 1; proposal stays X", title: "COMMIT에서 bottom이 정족수를 채워 다음 라운드를 연다", detail: "기존 제안은 남겨 두고 대기 시간을 늘린다. 정족수 기준은 그대로 둔다.", round: "r=1", phase: "CONVERGE", value: "X 또는 Y", proof: "이전 COMMIT(⊥)" },
  { code: "proposal = best_ticket(valid_converge_messages)", title: "허용된 후보 중 보정한 티켓이 가장 좋은 Y로 의견을 모은다", detail: "Y는 후보 집합에 있거나 이전 라운드에서 결정됐을 가능성을 뒷받침할 근거가 있어야 한다.", round: "r=1", phase: "PREPARE", value: "Y", proof: "CONVERGE(Y)" },
  { code: "if strong_commit(Y): broadcast DECIDE(Y)", title: "Y의 PREPARE와 COMMIT 정족수를 차례로 확인한다", detail: "다른 노드도 같은 근거를 검증할 수 있도록 COMMIT(Y)의 증거를 DECIDE 메시지에 붙인다.", round: "r=1", phase: "DECIDE", value: "Y", proof: "COMMIT(Y) quorum" },
  { code: "return Y, aggregate(strong_DECIDE(Y))", title: "Y의 DECIDE가 정족수를 채우면 결정과 인증서를 반환한다", detail: "앞 라운드에서 결정을 내리지 못했어도 새 라운드에서 안전성 기준을 유지하면서 진행성을 회복했다.", round: "종료", phase: "TERMINATED", value: "Y", proof: "DECIDE(Y) quorum" },
] as const;
const RECOVERY_NOTES = RECOVERY_LABELS.map((label, index) => `${label}. ${RECOVERY_SCENES[index].title} ${RECOVERY_SCENES[index].detail}`);

export function GpbftRecoveryPseudocodeViz() {
  const scenes = useAnimatedScenes(RECOVERY_SCENES.length, 6800, { loop: false });
  const scene = RECOVERY_SCENES[scenes.active];
  return (
    <VizFrame
      eyebrow="멈춘 라운드에서 다음 라운드로 넘어가는 의사 코드"
      title="근거가 부족하면 bottom에 투표한 뒤 다음 라운드에서 후보를 다시 좁힌다"
      description="X의 PREPARE가 멈춘 뒤 Y를 결정할 때까지 어떤 상태를 거치는지 살펴본다."
      note="의사 코드에서는 FIP-0086과 go-f3 v0.8.15에 나오는 함수의 역할을 알아보기 쉬운 이름으로 줄였다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="GossiPBFT에서 멈춘 라운드가 다음 라운드로 이어지는 의사 코드 일곱 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <div data-viz-scene-stage className="min-h-[51rem] space-y-4 sm:min-h-[33rem]">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-7">
            {RECOVERY_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-[9px] font-black ${index === scenes.active ? "border-primary bg-primary/10" : index < scenes.active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
          </div>
          <div className="border border-border bg-foreground p-4 text-background">
            <p className="text-[10px] font-black text-primary-foreground/70">실행 중인 의사코드 · {scenes.active + 1}/{RECOVERY_SCENES.length}</p>
            <code className="mt-2 block break-words font-mono text-[11px] font-bold leading-6 sm:text-sm">{scene.code}</code>
          </div>
          <div className="border border-border bg-background p-4">
            <h4 className="break-keep text-base font-black leading-7">{scene.title}</h4>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[["round", scene.round], ["현재 단계", scene.phase], ["표로 보낼 값", scene.value], ["다음 단계의 근거", scene.proof]].map(([label, value]) => <div key={label} className="min-w-0 border border-border bg-background p-3"><p className="text-[9px] font-bold text-muted-foreground">{label}</p><p className="mt-1 break-keep text-xs font-black leading-5">{value}</p></div>)}
          </div>
          <div className={`border-2 p-4 ${scene.value === "⊥" ? "border-amber-500 bg-amber-500/10" : "border-primary bg-primary/10"}`}>
            <p className="text-[9px] font-black text-muted-foreground">상태 변화</p>
            <p className="mt-1 break-keep text-xs font-black leading-6">{scene.value === "⊥" ? "특정 체인을 정하지 않고 다음 라운드에서 후보를 좁힐 조건을 갖춘다." : scenes.active === RECOVERY_SCENES.length - 1 ? "Y와 검증할 수 있는 인증서를 반환한다." : `${scene.value}를 다음 라운드에도 안전한 후보로 넘긴다.`}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={RECOVERY_LABELS} controlLabels={RECOVERY_LABELS} playLabel="GossiPBFT 복구 의사코드 재생" compact />
      </div>
      <StaticSceneList labels={RECOVERY_LABELS} notes={RECOVERY_NOTES} />
    </VizFrame>
  );
}

const BOUNDARY_ROWS = [
  ["Gossip 전송", "송신 측에서 발행 성공", "메시지를 퍼뜨리기 시작함", "모든 참여자가 받음"],
  ["메시지 수신", "다른 노드에서 받은 바이트", "검증 대기열에 넣을 수 있음", "유효한 투표"],
  ["투표 검증", "도메인·위원회·서명·앞선 투표 근거", "해당 단계와 값에 맞게 분류 가능", "정족수 도달"],
  ["단계 정족수", "같은 단계·값의 투표권 ≥ ceil(2W/3)", "다음 단계의 근거를 만들 수 있음", "인스턴스 종료"],
  ["DECIDE 진입", "해당 값이 COMMIT에서 강한 정족수를 채운 증거", "DECIDE 메시지를 보낼 수 있음", "결정 인증서 반환"],
  ["인스턴스 종료", "같은 값이 DECIDE에서 강한 정족수를 채운 증거", "결정과 인증서 반환", "애플리케이션 실행·EC 반영"],
] as const;

export function GpbftBoundaryViz() {
  return (
    <VizFrame eyebrow="같은 후보라도 처리가 어디까지 끝났는지 여섯 가지로 나뉜다" title="전송과 수신, 검증과 정족수 충족, 결정을 구분한다" description="관찰한 증거로 어디까지 결론을 내릴 수 있는지 확인한다." documentFlow canvasClassName="p-0">
      <ResponsiveVizTable columns={["관찰한 상태", "확인한 증거", "여기까지 말할 수 있음", "아직 말할 수 없음"]} rows={BOUNDARY_ROWS} desktopMinWidthClassName="min-w-[920px]" />
    </VizFrame>
  );
}

const FAILURE_ROWS = [
  ["다른 네트워크 이름", "서명 검증 실패", "상태 변화 없음"],
  ["다른 인스턴스·라운드·단계", "현재 집계에서 제외", "투표권 증가 없음"],
  ["같은 발신자가 재전송", "같은 단계와 라운드에서 한 번만 셈", "중복 투표권 0"],
  ["79/120", "강한 정족수 미달", "다음 증거 생성 금지"],
  ["통신이 끊겨 결정이 멈춤", "진행성 문제로 기록", "정족수 기준 유지"],
  ["회복 뒤 단일 인증서", "대기 시간 연장과 재전파 뒤 확인", "충돌하는 결정 0건"],
] as const;

export function GpbftFailureBoundaryViz() {
  return (
    <VizFrame eyebrow="출시 전 오류 재현" title="안전성이 깨진 경우와 진행이 멈춘 경우를 따로 기록한다" description="잘못된 메시지를 받았을 때는 상태가 그대로여야 한다. 통신이 회복되면 같은 기준을 유지하면서 진행해야 한다." documentFlow canvasClassName="p-0">
      <ResponsiveVizTable columns={["주입한 상황", "기대 판정", "반드시 남길 결과"]} rows={FAILURE_ROWS} desktopMinWidthClassName="min-w-[760px]" />
    </VizFrame>
  );
}
