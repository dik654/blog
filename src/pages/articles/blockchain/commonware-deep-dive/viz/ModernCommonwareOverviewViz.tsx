import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "조립", "블록 생성", "저장 확인", "합의 전달", "내용 검증", "최종 확정", "확정 기록"] as const;

const NOTES = [
  "Commonware의 브리지 예제는 블록 원문과 원문의 요약값, Simplex 인증서를 구분한다. 애플리케이션이 인덱서와 Simplex를 오가며 각각 어디까지 처리했는지 확인한다.",
  "Runtime Context에서 인덱서 스트림과 인증 P2P, 애플리케이션 수신함과 Simplex 엔진을 만든다. P2P 채널 0·1·2로 투표와 인증서, 자료 요청 처리기의 메시지를 나눠 보낸다.",
  "애플리케이션은 Random 블록 하나를 만들고 인코딩한 바이트 배열의 해시를 계산한다. 화면의 숫자 42는 설명을 위한 가정이다. 실제 코드는 실행 환경에서 난수를 얻는다.",
  "애플리케이션이 PutBlock으로 인덱서에 블록 원문을 보낸다. Success(true)를 받지 못하면 요약값을 Simplex에 넘기지 않고 이번 제안을 마친다.",
  "저장 확인을 받은 뒤에만 애플리케이션이 response.send(digest)를 호출한다. 원문은 인덱서에 남고 Simplex는 이 요약값에 합의한다.",
  "다른 제안을 검증하려면 애플리케이션이 GetBlock(digest)로 원문을 찾는다. 블록이 없으면 false를 반환한다. Bridge 블록이면 그 안에 든 외부 인증서까지 검증한다.",
  "Simplex가 최종 확정 인증서를 만들면 reporter로 연결된 같은 애플리케이션 수신함에 Activity::Finalization이 도착한다. 이 시점에는 인덱서에 인증서를 기록했는지 아직 알 수 없다.",
  "애플리케이션은 PutFinalization으로 인증서를 인덱서에 보낸다. 이 기록 요청에서 마지막으로 관찰할 수 있는 값은 Success 응답이다. 예제에서는 앱의 상태 루트를 따로 만들지 않는다.",
] as const;

const RECEIPTS = [
  "블록 원문과 요약값, 최종 확정 인증서를 따로 확인",
  "Runtime child context · P2P channel 0·1·2 · Application mailbox",
  "Random(42) 블록 원문 · hash(encode(block))",
  "PutBlock(block) → Success(true)",
  "response.send(digest) → Simplex proposal payload",
  "GetBlock(digest) → Block · verify=true/false",
  "Activity::Finalization(certificate) → Application reporter",
  "PutFinalization(certificate) → Success(true)",
] as const;

const ACTORS = [
  ["RUNTIME CONTEXT", "작업과 자원의 수명", "하위 실행 환경과 실행 자원을 만든다."],
  ["APPLICATION", "블록 원문과 검증", "원문에서 요약값을 계산하고 요약값으로 원문을 조회한다."],
  ["INDEXER", "블록과 인증서 보관", "Put과 Get 요청에 각각 응답한다."],
  ["SIMPLEX", "요약값 순서와 확정", "블록 내용을 직접 저장하지 않고 요약값에 합의한다."],
  ["AUTHENTICATED P2P", "투표·인증서·자료 요청 전달", "인증된 노드끼리 Simplex 메시지를 주고받는다."],
] as const;

const ACTIVE_ACTORS: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4],
  [0, 1, 2, 3, 4],
  [1],
  [1, 2],
  [1, 3, 4],
  [1, 2],
  [1, 3, 4],
  [1, 2],
];

const TOKEN_LEFT = [50, 10, 30, 50, 70, 30, 30, 50] as const;

function ActorCell({ index, active }: { index: number; active: boolean }) {
  const [name, role, detail] = ACTORS[index];
  return (
    <div className={`min-w-0 bg-background p-2.5 sm:p-3 ${active ? "ring-2 ring-inset ring-primary" : "opacity-45"}`}>
      <span className={`block break-keep text-[8px] font-black leading-3 ${active ? "text-primary" : "text-muted-foreground"}`}>{name}</span>
      <strong className="mt-1 block break-keep text-[10px] leading-4 sm:text-xs sm:leading-5">{role}</strong>
      <span className="mt-1 block break-keep text-[9px] leading-4 text-muted-foreground sm:text-[10px]">{detail}</span>
    </div>
  );
}

function SystemMap({ active, reducedMotion }: { active: number; reducedMotion: boolean }) {
  const activeActors = ACTIVE_ACTORS[active];
  return (
    <div aria-label="Commonware 브리지 예제의 실행 환경과 애플리케이션, 인덱서와 Simplex, P2P의 역할">
      <div className="hidden grid-cols-5 gap-px bg-border p-px sm:grid">
        {ACTORS.map((actor, index) => <ActorCell key={actor[0]} index={index} active={activeActors.includes(index)} />)}
      </div>

      <div className="grid gap-px bg-border p-px sm:hidden">
        {ACTORS.map((actor, index) => <ActorCell key={actor[0]} index={index} active={activeActors.includes(index)} />)}
      </div>

      <div className="relative mt-3 hidden h-12 border-y border-border bg-background sm:block" aria-hidden="true">
        <div className="absolute inset-x-[10%] top-1/2 h-px bg-border" />
        {[10, 30, 50, 70, 90].map((left) => <span key={left} className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-background" style={{ left: `${left}%` }} />)}
        <span
          className={`absolute top-1/2 flex h-6 min-w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background px-1 font-mono text-[8px] font-black text-primary ${reducedMotion ? "transition-none" : "transition-[left] duration-1000 ease-in-out"}`}
          style={{ left: `${TOKEN_LEFT[active]}%` }}
        >
          {active + 1}
        </span>
      </div>

      <div className="mt-2 grid min-h-[5.5rem] grid-cols-[0.62fr_1.38fr] gap-px bg-border p-px sm:mt-3 sm:min-h-[5rem]">
        <div className="min-w-0 bg-background p-2.5 sm:p-3">
          <span className="text-[9px] font-bold text-muted-foreground">현재 장면</span>
          <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[active]}</strong>
        </div>
        <div className="min-w-0 bg-background p-2.5 sm:p-3">
          <span className="text-[9px] font-bold text-muted-foreground">확인된 상태</span>
          <strong className="mt-1 block break-keep text-[10px] leading-4 text-primary sm:text-sm sm:leading-5">{RECEIPTS[active]}</strong>
        </div>
      </div>
    </div>
  );
}

export default function CommonwareOverviewFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3500, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="개념 경로 · Commonware v2026.9.0"
      title="블록 원문에서 요약값을 만들고 최종 확정을 기록하기까지"
      description="Random 블록 하나로 애플리케이션과 인덱서, Simplex가 각각 어디까지 처리했는지 확인한다."
      note="화면의 Random(42)는 설명을 위해 가정했다. 메시지 순서와 실패할 때의 처리는 Commonware v2026.9.0 커밋 d476a236의 브리지 예제 코드에서 확인했다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-commonware-overview-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Commonware 브리지 예제에서 블록과 요약값, 최종 확정 기록을 주고받는 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div className="min-w-0" aria-label="Commonware 브리지 예제의 여덟 장면">
            <div className="grid min-w-0 grid-cols-4 gap-px bg-border p-px sm:grid-cols-8">
              {SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-0.5 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:min-w-0 lg:py-2 ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 sm:mt-3"><SystemMap active={active} reducedMotion={scenes.reducedMotion} /></div>
          <p data-scene-note className="mt-2 min-h-[7.5rem] border-l-2 border-primary/50 pl-2.5 text-[10px] leading-4 text-muted-foreground sm:mt-3 sm:min-h-[5rem] sm:pl-4 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="재생" className="mt-0 sm:mt-4" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
