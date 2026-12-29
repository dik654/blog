import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = ["EC 후보", "회차 입력", "79 실패", "80 통과", "인증서", "검증·저장", "확정 구간"] as const;
const TRACE_SCENES = [
  { owner: "기대 합의(EC)", title: "현재 체인의 끝인 T101은 유효해도 바뀔 수 있다", detail: "앨리스가 밥에게 보낸 송금 M5가 T101에 들어갔다. 더 무거운 유효한 갈래가 오면 체인이 재구성돼 끝이 바뀔 수 있다.", proposal: "T98 → T100 → T101", base: "T98 · 이전 F3 확정", committee: "아직 회차 시작 전", certificate: "없음", evidence: "EC 검증 결과와 체인 가중치" },
  { owner: "F3 입력 준비", title: "42회차에 기준점과 후보, 투표권 표 PT42를 함께 넣는다", detail: "후보는 T98을 그대로 이어야 한다. 서명할 내용에는 네트워크 이름, 회차, 기록을 식별하는 값과 다음 투표권 표의 CID도 들어간다.", proposal: "T98 → T100 → T101", base: "T98 · 되돌리지 않음", committee: "PT42 · 전체 120", certificate: "42회차 진행 중", evidence: "입력과 부가 데이터" },
  { owner: "GPBFT · DECIDE 수집", title: "PT42에서 합계 79는 강한 정족수에 못 미친다", detail: "문턱은 ceil(2×120÷3)=80이다. 유효한 서명자들의 투표권 합계가 79라면 후보가 유효해도 인증서를 만들 수 없다.", proposal: "T101 결정 후보", base: "T98", committee: "79 / 120 · 실패", certificate: "생성 불가", evidence: "검증한 서명자 비트열" },
  { owner: "GPBFT · DECIDE 수집", title: "PT42에서 합계 80이면 강한 정족수를 채운다", detail: "중복 서명자를 빼고 PT42에 적힌 환산 투표권을 더한다. 현재 투표권 표를 대신 쓰면 안 된다.", proposal: "T101 결정", base: "T98", committee: "80 / 120 · 통과", certificate: "DECIDE 결정 근거 확보", evidence: "집계 서명과 정족수" },
  { owner: "go-f3 · 인증서 생성", title: "결정 근거를 42회차 확정 인증서에 담는다", detail: "인증서에는 ECChain, 부가 데이터, 서명자 비트열, 집계 서명과 다음 위원회를 정할 투표권 표의 변경분이 들어간다.", proposal: "ECChain · T98…T101", base: "ECChain.Base = T98", committee: "PT42의 서명자", certificate: "C42 생성", evidence: "확정 인증서 C42" },
  { owner: "인증서 검증과 저장", title: "C42를 PT42로 검증한 뒤 변경분으로 PT43을 만든다", detail: "회차·기준점·체인·서명을 확인하고 투표권 변경분을 적용한다. 계산한 PT43의 CID가 인증서에 기록한 값과 같아야 저장한다.", proposal: "T101 검증 완료", base: "T98 연결 확인", committee: "PT42 → Δ42 → PT43", certificate: "C42 저장", evidence: "검증한 인증서와 PT43의 CID" },
  { owner: "Lotus EC 어댑터", title: "T101까지 확정하면 이후에도 그 구간을 지킨다", detail: "EC는 T101을 잇는 갈래 안에서 계속 가중치를 비교한다. T101과 충돌하는 갈래는 더 무거워도 후보가 될 수 없다.", proposal: "새 EC 헤드 · T104", base: "F3 확정 지점 · T101", committee: "다음 회차 · PT43", certificate: "최근 인증서 C42", evidence: "확정 구간을 포함하는지 확인" },
] as const;
const TRACE_NOTES = TRACE_SCENES.map((scene, index) => `${TRACE_LABELS[index]}. ${scene.title}. ${scene.detail} 이 단계에서 확인한 근거는 ‘${scene.evidence}’다.`);

export function FilecoinF3TraceViz() {
  const scenes = useAnimatedScenes(TRACE_SCENES.length, 8200, { loop: false });
  return <VizFrame
    eyebrow="앨리스의 송금 M5 · EC 헤드 T101 · GPBFT 42회차"
    title="송금 M5가 든 T101을 선택한 뒤 무엇을 확인할까?"
    description="EC가 선택한 T101을 42회차에 제안한다. 투표권 합계 79는 부족하고 80이면 정족수를 채운다. 인증서와 다음 투표권 표를 확인한 뒤에는 T101을 잇는 갈래만 남긴다."
    note="T98·T101·T104와 42회차는 예시다. 본문의 기준점 B는 T98이고, 후보 B→C→D는 T98→T100→T101이다. 강한 정족수는 FIP-0086과 go-f3 v0.8.15의 ceil(2W/3) 규칙으로 계산한다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="Filecoin F3 인증서 생성 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage>
          <StableSceneStack
            active={scenes.active}
            scenes={TRACE_SCENES.map((scene, active) => (
              <div key={scene.title} className="space-y-4">
                <div className="grid grid-cols-2 gap-1.5 min-[380px]:grid-cols-3 lg:grid-cols-7">{TRACE_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-xs font-black ${index === active ? "border-primary bg-primary/10" : index < active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}</div>
                <div className="grid grid-cols-1 gap-px bg-border p-px lg:grid-cols-[minmax(0,1.35fr)_minmax(14rem,0.65fr)]">
                  <div className="bg-background p-4 sm:p-5"><p className="text-xs font-black text-primary">현재 담당 · {scene.owner}</p><h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">{scene.title}</h4><p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p><div className="mt-5 h-1.5 bg-border/70" aria-label={`전체 진행 ${active + 1}/${TRACE_SCENES.length}`}><div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${((active + 1) / TRACE_SCENES.length) * 100}%` }} /></div></div>
                  <div className="bg-background p-4 sm:p-5"><p className="text-xs font-bold text-muted-foreground">이 단계에서 새로 생긴 근거</p><p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">{scene.evidence}</p><p className="mt-4 break-keep text-xs leading-5 text-muted-foreground">앞 단계의 기록만으로는 다음 단계까지 끝났는지 알 수 없다.</p></div>
                </div>
                <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 lg:grid-cols-4">{[["EC 후보", scene.proposal], ["확정 기준점", scene.base], ["검증 위원회", scene.committee], ["인증서", scene.certificate]].map(([label, value], index) => <div key={label} className={`relative min-w-0 border bg-background p-3 ${index <= Math.min(3, Math.floor((active + 1) / 2)) ? "border-primary/60" : "border-border"}`}><span className={`absolute -left-1 top-4 size-2 ${index <= Math.floor((active + 1) / 2) ? "bg-primary" : "bg-border"}`} /><p className="text-xs font-bold text-muted-foreground">{label}</p><p className="mt-2 break-keep font-mono text-xs font-bold leading-5">{value}</p></div>)}</div>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="F3 인증서 경로 재생" compact />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </div>
  </VizFrame>;
}

const CATCHUP_LABELS = ["출발점", "다음 인증서", "연결 검사", "서명·정족수", "다음 표", "저장·반복"] as const;
const CATCHUP_SCENES = [
  { line: 1, title: "검증한 C42와 PT43에서 시작한다", detail: "이미 검증한 인증서와 다음 회차에 쓸 투표권 표를 출발점으로 고정한다. 최신 인증서 한 장을 처음부터 신뢰하지 않는다.", instance: "다음 회차 43", base: "C42.Head = T101", table: "신뢰한 PT43", result: "C43 대기" },
  { line: 2, title: "다른 노드에서 43회차 인증서를 받는다", detail: "연속된 범위의 인증서를 요청한다. 받은 순서나 개수만으로는 신뢰할 수 없어 다음 단계에서 모두 검증한다.", instance: "받은 회차 43", base: "기재된 기준점 T101", table: "PT43 유지", result: "검증 전 C43" },
  { line: 3, title: "회차·네트워크·기준점과 ECChain 구조를 먼저 확인한다", detail: "43 대신 44가 오면 한 회차가 빠진 것이다. 기준점이 T101과 다를 때도 연결이 끊긴다. 이때는 마지막으로 신뢰한 상태에서 멈춘다.", instance: "다음 회차 43 일치", base: "예상한 T101 일치", table: "PT43 사용 전", result: "적용 범위와 연결 확인" },
  { line: 4, title: "PT43으로 서명자의 투표권과 집계 서명을 검증한다", detail: "43회차에는 PT43을 쓴다. 현재 표가 PT44여도 바꿔 쓰지 않는다. 서명자의 투표권이 ceil(2W/3)에 못 미치거나 서명이 틀리면 거부한다.", instance: "C43의 서명 대상", base: "T101 → T104", table: "PT43 · 서명자 84/120", result: "서명·정족수 통과" },
  { line: 5, title: "PT43에 C43의 변경분을 적용해 PT44를 구한다", detail: "참여자의 투표권과 서명 키 변경을 반영한다. 계산한 CID가 C43의 부가 데이터에 기록한 값과 같은지 확인한다.", instance: "다음 회차 44 예정", base: "새 끝 T104", table: "PT43 + Δ43 = PT44", result: "PT44의 CID 일치" },
  { line: 6, title: "C43과 PT44를 저장하고 다음 회차에서 검증을 반복한다", detail: "최신 인증서로 곧장 건너뛰지 않는다. C43 검증에 실패했다면 마지막으로 신뢰한 C42·PT43을 유지한 채 다른 노드에서 다시 받는다.", instance: "최근 43 · 다음 44", base: "T104까지 확정", table: "신뢰한 PT44", result: "C44 대기" },
] as const;
const CATCHUP_CODE = ["trusted = (cert[i], powerTable[i+1])", "next = receiveCertificate(i + 1)", "require next.instance, network, base, chain are valid", "require verifySignatureAndQuorum(next, powerTable[i+1])", "powerTable[i+2] = applyAndCheckCID(next.delta)", "store(next, powerTable[i+2]); repeat"] as const;
const CATCHUP_NOTES = CATCHUP_SCENES.map((scene, index) => `${CATCHUP_LABELS[index]}. ${scene.title}. ${scene.detail}`);

export function CertificateCatchupViz() {
  const scenes = useAnimatedScenes(CATCHUP_SCENES.length, 8600, { loop: false });
  return <VizFrame
    eyebrow="노드 첫 시작 · C42/PT43 → C43/PT44"
    title="인증서 C43을 확인하면 다음 회차의 투표권 표 PT44를 얻는다"
    description="강조한 의사코드 한 줄과 그때의 기록을 대조한다. 검사에 실패하면 어느 인증서와 투표권 표에서 멈추는지 본다."
    note="certexchange가 인증서를 받는다. certs와 certstore는 인증서와 투표권 표를 검증하고 저장한다. 여기서는 세 부분의 일을 순서대로 보여 준다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="Filecoin F3 인증서 따라잡기 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage>
          <StableSceneStack
            active={scenes.active}
            scenes={CATCHUP_SCENES.map((scene, active) => (
              <div key={scene.title} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                  <div className="border border-border bg-background p-3 sm:p-4"><p className="mb-3 text-xs font-black text-primary">검증 반복문의 현재 줄</p><ol className="space-y-1 font-mono text-xs leading-5">{CATCHUP_CODE.map((code, index) => <li key={code} className={`grid grid-cols-[1.25rem_minmax(0,1fr)] gap-2 border-l-2 px-2 py-1.5 ${index + 1 === scene.line ? "border-primary bg-primary/10 text-foreground" : index + 1 < scene.line ? "border-foreground/30 text-muted-foreground" : "border-border text-muted-foreground"}`}><span>{index + 1}</span><span className="break-words">{code}</span></li>)}</ol></div>
                  <div className="border border-primary/50 bg-background p-4 sm:p-5"><p className="text-xs font-black text-primary">{active + 1}. {CATCHUP_LABELS[active]}</p><h4 className="mt-2 break-keep text-base font-black leading-6">{scene.title}</h4><p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p><div className="mt-4 h-1.5 bg-border/70"><div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${((active + 1) / CATCHUP_SCENES.length) * 100}%` }} /></div></div>
                </div>
                <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 lg:grid-cols-4">{[["회차", scene.instance], ["기준점 연결", scene.base], ["투표권 표", scene.table], ["판정", scene.result]].map(([label, value]) => <div key={label} className="min-w-0 border border-border bg-background p-3"><p className="text-xs font-bold text-muted-foreground">{label}</p><p className="mt-2 break-keep font-mono text-xs font-bold leading-5">{value}</p></div>)}</div>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={CATCHUP_LABELS} controlLabels={CATCHUP_LABELS} playLabel="인증서 따라잡기 재생" compact />
      </div>
      <StaticSceneList labels={CATCHUP_LABELS} notes={CATCHUP_NOTES} />
    </div>
  </VizFrame>;
}

export function InstancePowerViz() {
  return (
    <VizFrame
      eyebrow="42회차 · 기준점 T98"
      title="후보를 확인하고 PT42에서 투표권을 더한다"
      description="T98까지는 이미 확정했다. 이번 후보는 T100을 지나 송금 M5가 든 T101까지 이어진다."
      note="유효한 서명자의 투표권을 중복 없이 더한다. 전체 120의 2/3가 80이므로 합계가 79에서 80으로 바뀌면 문턱에 닿는다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <ol className="grid grid-cols-3 gap-1 text-center text-xs sm:gap-3">
        {[["T98", "확정 기준점"], ["T100", "후보 경로"], ["T101", "송금 M5"]].map(([block, role], i) => (
          <li key={block} className={`min-w-0 border px-1 py-3 ${i === 0 ? "border-primary bg-primary/10" : "border-dashed border-border bg-background"}`}>
            <strong className="block font-mono text-sm">{block}</strong>
            <span className="mt-1 block leading-5">{role}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 space-y-4 border-t border-border pt-4">
        <p className="text-sm font-bold">42회차 투표권 표 PT42</p>
        {[79, 80].map((power) => (
          <div key={power}>
            <p className="mb-2 flex flex-wrap justify-between gap-1 text-sm">
              <span className="font-mono">{power} / 120</span>
              <strong>{power < 80 ? "정족수 미달" : "정족수 충족"}</strong>
            </p>
            <div className="relative h-3 bg-border" aria-hidden="true">
              <div className="h-full bg-primary" style={{ width: `${(power / 120) * 100}%` }} />
              <span className="absolute -inset-y-1 left-2/3 border-l border-foreground" />
            </div>
          </div>
        ))}
        <p className="text-xs leading-5 text-muted-foreground">세로선은 전체 투표권 120 중 문턱인 80의 위치다.</p>
      </div>
    </VizFrame>
  );
}

export function ReleaseStatusViz() {
  return (
    <VizFrame
      eyebrow="EC 헤드와 F3 확정 지점"
      title="T104를 본 뒤 C43을 검증하면 확정 지점도 바뀐다"
      description="송금 M5가 든 T101과 뒤에 온 T104를 함께 보자. 인증서를 어디까지 검증했느냐에 따라 F3가 확정한 구간이 달라진다."
      note="인증서가 있어도 송금 실행 결과는 별도로 확인한다. 외부 처리는 해당 인증서와 애플리케이션 상태 영수증이 모두 맞을 때만 허용한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {[
          ["C42까지 검증", "T101", "C43을 아직 확인하지 못했다면 EC가 T104까지 진행해도 확정 지점은 T101이다."],
          ["C43까지 검증", "T104", "C43이 T101을 이어 T104까지 확정한 기록을 투표권 표와 대조했다."],
        ].map(([label, checkpoint, detail]) => (
          <div key={label} className="min-w-0 border-l-2 border-primary pl-3">
            <p className="text-sm font-bold">{label}</p>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex flex-wrap justify-between gap-2"><dt>EC 헤드</dt><dd className="font-mono">T104</dd></div>
              <div className="flex flex-wrap justify-between gap-2"><dt>F3 확정 지점</dt><dd className="font-mono font-bold text-primary">{checkpoint}</dd></div>
            </dl>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
