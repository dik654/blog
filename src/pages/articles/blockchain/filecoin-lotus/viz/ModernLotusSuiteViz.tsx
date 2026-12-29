import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const TRACE_LABELS = ["업로드", "등록", "배정", "계산", "제출", "포함", "확인", "전달"] as const;
const TRACE_SCENES = [
  {
    owner: "사용자 → Curio 계약 접수 API",
    title: "파일 D7과 원하는 보관 조건을 보낸다",
    detail: "업로드 영수증은 Curio가 파일을 받았다는 기록이다. 아직 섹터는 없고 체인에도 보관 상태가 남지 않는다.",
    db: "조각 D7 업로드 완료",
    storage: "조각 D7의 바이트",
    chain: "변화 없음",
    receipt: "업로드 영수증",
  },
  {
    owner: "Curio · HarmonyDB",
    title: "조각 D7을 섹터 42에 담을 작업을 등록한다",
    detail: "DB에 업로드 상태와 작업 상태를 기록한다. 대기 중인 작업 행에는 아직 담당 노드 번호가 없다.",
    db: "작업 701 · owner_id=NULL",
    storage: "조각 D7 · 섹터 42 예정",
    chain: "변화 없음",
    receipt: "작업 번호 701",
  },
  {
    owner: "Curio · HarmonyTask",
    title: "노드 27이 작업 701을 맡는다",
    detail: "자원과 CanAccept 조건을 통과한 노드 중 한 곳만 SQL로 owner_id에 자신의 번호를 기록한다.",
    db: "작업 701 · owner_id=27",
    storage: "임시 작업 경로 예약",
    chain: "변화 없음",
    receipt: "담당 노드 27",
  },
  {
    owner: "Curio 작업 노드 · 저장 경로",
    title: "CommD·CommR와 보관 증명을 만든다",
    detail: "계산을 마쳐도 결과가 체인에 들어간 것은 아니다. 파일을 바꾸거나 메시지를 보내기 전에 stillOwned로 실행 권한을 다시 확인한다.",
    db: "after_tree_r=true",
    storage: "CommD · CommR · PoRep",
    chain: "제출 전",
    receipt: "산출물의 요약값",
  },
  {
    owner: "Curio 메시지 작업 → Lotus RPC",
    title: "섹터 42의 메시지를 현재 체인 상태에 맞춰 제출한다",
    detail: "내용 식별자(CID)로 제출한 메시지를 찾는다. Lotus가 요청을 받았어도 체인이 이 메시지를 채택했는지는 아직 알 수 없다.",
    db: "task_commit_msg=884",
    storage: "섹터 산출물 보존",
    chain: "메시지 CID M42",
    receipt: "제출 영수증 M42",
  },
  {
    owner: "Lotus 노드 · ChainStore / StateManager",
    title: "블록을 검증하고 실행한 결과를 체인에 반영한다",
    detail: "Lotus가 관리하는 기록은 검증한 블록 묶음과 상태 루트, 영수증 루트다. 작업 행은 계속 Curio가 관리한다.",
    db: "대기하던 메시지 포함",
    storage: "섹터 42 유지",
    chain: "블록 묶음 T · 영수증 R42",
    receipt: "메시지 포함 기록",
  },
  {
    owner: "Curio의 체인 감시 기능",
    title: "체인 영수증과 액터 상태를 읽고 다음 작업으로 넘어간다",
    detail: "체인이 재구성될 수 있는 구간과 정책상 최종 확인 시점을 구분한다. 작업 성공만 보고 액터 상태를 추측하지 않는다.",
    db: "after_commit_msg_success=true",
    storage: "봉인한 섹터 42",
    chain: "액터 상태 · 활성",
    receipt: "체인 반영 확인",
  },
  {
    owner: "Curio 파일 전달 서비스 → 사용자",
    title: "색인과 저장 경로에서 파일을 찾아 돌려준다",
    detail: "파일을 보관했다는 증명과 사용자가 파일을 받았다는 기록은 따로 남는다. 받은 바이트의 CID까지 확인해야 전달이 끝난다.",
    db: "파일 전달 요청 완료",
    storage: "조각 D7 읽기",
    chain: "활성 상태 참조",
    receipt: "받은 바이트의 CID 일치",
  },
] as const;

const TRACE_NOTES = TRACE_SCENES.map((scene, index) => `${TRACE_LABELS[index]} 단계다. ${scene.title}. ${scene.detail} 이때 남는 기록은 ‘${scene.receipt}’다.`);

export function LotusSuiteTraceViz() {
  const scenes = useAnimatedScenes(TRACE_SCENES.length, 8200, { loop: false });

  return <VizFrame
    eyebrow="파일 D7 · 섹터 42 · 메시지 M42"
    title="파일 D7을 올리고 다시 받기까지 어떤 기록이 남을까?"
    description="장면마다 누가 일을 맡고 DB·저장 경로·체인에 어떤 완료 기록을 남기는지 본다."
    note="D7·42·701·M42는 단계를 구분하기 위한 예시 번호다. 처리 시간과 성공률을 측정한 결과가 아니다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="Lotus와 Curio의 파일 보관 흐름 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage>
          <StableSceneStack
            active={scenes.active}
            scenes={TRACE_SCENES.map((scene, active) => (
              <div key={scene.title} className="space-y-4">
                <div className="grid grid-cols-2 gap-1.5 min-[370px]:grid-cols-4 lg:grid-cols-8">
                  {TRACE_LABELS.map((label, index) => <div key={label} className={`border px-1 py-2 text-center text-xs font-black transition-colors duration-300 ${index === active ? "border-primary bg-primary/10" : index < active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}. {label}</div>)}
                </div>

                <div className="grid grid-cols-1 gap-px bg-border p-px lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
                  <div className="bg-background p-4 sm:p-5">
                    <p className="text-xs font-black text-primary">현재 담당 · {scene.owner}</p>
                    <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">{scene.title}</h4>
                    <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
                    <div className="mt-5 h-1.5 bg-border/70" aria-label={`전체 진행 ${active + 1}/${TRACE_SCENES.length}`}>
                      <div className="h-full bg-primary transition-[width] duration-500" style={{ width: `${((active + 1) / TRACE_SCENES.length) * 100}%` }} />
                    </div>
                  </div>
                  <div className="bg-background p-4 sm:p-5">
                    <p className="text-xs font-bold text-muted-foreground">현재 단계의 완료 증거</p>
                    <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-sm font-black">{scene.receipt}</p>
                    <p className="mt-4 text-xs leading-5 text-muted-foreground">이 기록을 다음 단계에서 사용한다. 그 단계까지 끝났는지는 따로 확인한다.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    ["HarmonyDB", "작업·담당 노드·재시도", scene.db],
                    ["저장 경로", "데이터 조각·섹터 산출물", scene.storage],
                    ["Lotus 체인", "블록 묶음·상태·영수증", scene.chain],
                  ].map(([name, role, value], index) => <div key={name} className={`relative min-w-0 border bg-background p-4 ${value === "변화 없음" || value === "제출 전" ? "border-border" : "border-primary/50"}`}>
                    <span className={`absolute -left-1 top-5 size-2 ${index <= Math.min(active, 2) ? "bg-primary" : "bg-border"}`} />
                    <p className="text-xs font-bold text-muted-foreground">{role}</p>
                    <h5 className="mt-1 text-xs font-black">{name}</h5>
                    <p className="mt-3 break-words font-mono text-xs leading-5">{value}</p>
                  </div>)}
                </div>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="파일 경로 재생" compact />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </div>
  </VizFrame>;
}

const OWNER_ROWS = [
  ["체인 노드", "Lotus", "ChainStore · StateManager", "검증한 블록 묶음과 상태·영수증 루트", "Filecoin 네트워크"],
  ["작업 제어", "Curio HarmonyTask", "HarmonyDB", "작업·owner_id·재시도 횟수와 실행 이력", "Curio 클러스터"],
  ["계산·보관", "Curio 작업 노드", "조각·임시 파일·섹터 경로", "CommD·CommR·증명과 파일 바이트", "저장 장비"],
  ["서비스 결과", "계약 접수와 파일 전달 서비스", "요청·색인·전달 기록", "업로드·검색·검증한 바이트", "사용자가 파일을 받는 곳"],
] as const;

export function LotusOwnershipMapViz() {
  return <VizFrame
    eyebrow="서비스별 기록과 저장 위치"
    title="파일 D7을 맡긴 뒤 기록을 어디에서 찾을까?"
    description="한 줄씩 읽으며 각 프로그램이 무엇을 보관하고 그 기록으로 무엇을 확인할 수 있는지 본다."
    note="프로그램을 한 장비에서 돌리든 여러 장비에 나누든, 누가 기록을 갱신하고 무엇으로 완료를 확인할지는 따로 적어 둔다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div className="space-y-3">
      {OWNER_ROWS.map(([view, process, state, evidence, boundary], index) => <div key={view} className="grid min-w-0 grid-cols-1 gap-px bg-border p-px sm:grid-cols-[5.5rem_7.5rem_minmax(0,1fr)] lg:grid-cols-[6rem_8rem_minmax(0,1fr)_minmax(0,1fr)_7rem]">
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">관점 {index + 1}</p><strong className="mt-1 block text-xs">{view}</strong></div>
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">실행 주체</p><strong className="mt-1 block break-keep text-xs">{process}</strong></div>
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">계속 남는 기록</p><p className="mt-1 break-keep text-xs font-semibold">{state}</p></div>
        <div className="hidden bg-background p-3 lg:block"><p className="text-xs text-muted-foreground">확인 가능한 사실</p><p className="mt-1 break-keep text-xs font-semibold">{evidence}</p></div>
        <div className="hidden bg-background p-3 text-right lg:block"><p className="text-xs text-muted-foreground">장애가 나면 확인할 곳</p><p className="mt-1 text-xs font-semibold">{boundary}</p></div>
        <div className="bg-background p-3 sm:col-span-3 lg:hidden"><p className="text-xs text-muted-foreground">확인할 사실과 장애가 나면 살펴볼 곳</p><p className="mt-1 break-keep text-xs font-semibold">{evidence} · {boundary}</p></div>
      </div>)}
    </div>
  </VizFrame>;
}

const TASK_LABELS = ["대기", "검사", "배정", "실행", "기록", "재개"] as const;
const TASK_SCENES = [
  { title: "담당자가 없는 작업 행을 만든다", row: "id=701 · owner_id=NULL · retries=0", machine: "아직 없음", result: "대기", detail: "Adder는 작업을 실행하지 않고 HarmonyDB에 등록한다." },
  { title: "각 노드가 작업을 맡을 수 있는지 확인한다", row: "id=701 · owner_id=NULL · retries=0", machine: "CPU·RAM·GPU·저장 경로와 CanAccept", result: "배정 후보 선별", detail: "자원이 부족하거나 작업별 CanAccept 조건에 맞지 않으면 작업은 대기 상태로 남는다." },
  { title: "후보 중 노드 27만 작업을 맡는다", row: "id=701 · owner_id=27 · retries=0", machine: "노드 27", result: "배정 완료", detail: "한 트랜잭션 안에서 FOR UPDATE SKIP LOCKED로 행을 잠그고 owner_id를 갱신한다." },
  { title: "노드 27이 실행 권한을 확인하며 일한다", row: "id=701 · owner_id=27 · retries=0", machine: "노드 27 · Do()", result: "실행 중", detail: "stillOwned가 false라면 파일을 바꾸거나 메시지를 보내는 일을 중단한다." },
  { title: "성공과 실패를 구분해 기록한다", row: "성공 시 행 삭제 / 실패 시 owner_id=NULL · retries=1", machine: "실행 이력에 담당자·시간·결과 기록", result: "완료 또는 재시도", detail: "성공한 작업은 진행 중인 작업 표에서 지우고 이력에 남긴다. 재시도할 수 있는 실패라면 담당자 지정을 해제한다." },
  { title: "다시 시작하면 DB 기록부터 읽는다", row: "미완료 작업 행 또는 완료 이력", machine: "복구 절차", result: "기록을 대조한 뒤 재개", detail: "재시작만으로는 계산이 끝났는지 알 수 없다. 각 작업의 산출물과 체인 영수증을 다시 대조한다." },
] as const;
const TASK_NOTES = TASK_SCENES.map((scene, index) => `${TASK_LABELS[index]} 단계다. ${scene.title}. ${scene.detail} DB에는 ‘${scene.row}’로 남는다.`);

export function CurioTaskLifecycleViz() {
  const scenes = useAnimatedScenes(TASK_SCENES.length, 7600, { loop: false });

  return <VizFrame
    eyebrow="HarmonyTask · 작업 701"
    title="작업 701을 맡은 노드와 재시도 횟수는 어떻게 바뀔까?"
    description="담당 노드 번호인 owner_id와 실행 이력을 대조한다."
    note="Curio v1.29.0의 HarmonyTask 코드에서 작업 상태가 바뀌는 과정을 확인했다. 봉인 작업의 산출물은 각 작업을 구현한 코드에서 따로 검증한다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div id={scenes.playbackId} tabIndex={0} onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:ring-2 focus-visible:ring-primary" aria-label="Curio HarmonyTask 상태 전이 장면 탐색기">
      <div data-viz-live-only className="space-y-4">
        <div data-viz-scene-stage>
          <StableSceneStack
            active={scenes.active}
            scenes={TASK_SCENES.map((scene, active) => (
              <div key={scene.title} className="space-y-4">
                <div className="flex items-center gap-1">
                  {TASK_LABELS.map((label, index) => <div key={label} className="flex min-w-0 flex-1 items-center gap-1">
                    <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-black ${index === active ? "border-primary bg-primary text-primary-foreground" : index < active ? "border-foreground/40 bg-background" : "border-border bg-background text-muted-foreground"}`}>{index + 1}</span>
                    {index < TASK_LABELS.length - 1 && <span className={`h-px min-w-0 flex-1 ${index < active ? "bg-primary" : "bg-border"}`} />}
                  </div>)}
                </div>

                <div className="border border-border bg-background p-4 sm:p-5">
                  <p className="text-xs font-black text-primary">{active + 1}. {TASK_LABELS[active]}</p>
                  <h4 className="mt-2 break-keep text-base font-black leading-6">{scene.title}</h4>
                  <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.detail}</p>
                  <div className="mt-4 grid grid-cols-1 gap-px bg-border p-px sm:grid-cols-3">
                    <div className="bg-background p-3"><p className="text-xs text-muted-foreground">harmony_task</p><p className="mt-1 break-words font-mono text-xs font-bold leading-5">{scene.row}</p></div>
                    <div className="bg-background p-3"><p className="text-xs text-muted-foreground">실행 주체·조건</p><p className="mt-1 break-keep text-xs font-bold leading-5">{scene.machine}</p></div>
                    <div className="bg-background p-3"><p className="text-xs text-muted-foreground">현재 판정</p><p className="mt-1 font-mono text-xs font-black leading-5 text-primary">{scene.result}</p></div>
                  </div>
                </div>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={TASK_LABELS} controlLabels={TASK_LABELS} playLabel="작업 상태 재생" compact />
      </div>
      <StaticSceneList labels={TASK_LABELS} notes={TASK_NOTES} />
    </div>
  </VizFrame>;
}

const COMPLETION_STEPS = [
  ["01", "업로드", "데이터 조각의 바이트와 CID를 받았다.", "섹터가 생겼는지는 아직 모른다."],
  ["02", "계산", "CommD·CommR와 증명을 만들었다.", "체인에 들어갔는지는 아직 모른다."],
  ["03", "제출", "메시지 CID와 전송 결과를 받았다.", "액터 상태가 바뀌었는지는 아직 모른다."],
  ["04", "체인", "블록 묶음의 영수증과 액터 상태를 확인했다.", "사용자가 파일을 받았는지는 아직 모른다."],
  ["05", "전달", "사용자가 받은 바이트의 CID가 일치한다.", "파일 전달까지 끝났다."],
] as const;

export function LotusCompletionBoundaryViz() {
  return <VizFrame
    eyebrow="다섯 단계의 완료 기록"
    title="각 영수증으로 어디까지 확인할 수 있을까?"
    description="한 단계의 기록을 다음 단계에서 사용하더라도 완료 여부는 단계마다 확인한다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div className="relative grid grid-cols-1 gap-3">
      <div className="absolute bottom-5 left-[1.1rem] top-5 w-px bg-border sm:left-[2rem]" aria-hidden="true" />
      {COMPLETION_STEPS.map(([n, title, proof, boundary], index) => <div key={n} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 sm:grid-cols-[4rem_6rem_minmax(0,1fr)_minmax(0,0.8fr)] sm:items-center">
        <div className={`z-10 flex size-9 items-center justify-center rounded-full border font-mono text-xs font-black sm:mx-auto ${index === COMPLETION_STEPS.length - 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>{n}</div>
        <strong className="hidden text-xs sm:block">{title}</strong>
        <div className="min-w-0 border border-border bg-background p-3"><p className="text-xs text-muted-foreground sm:hidden">{title}</p><p className="mt-1 break-keep text-xs font-semibold">{proof}</p></div>
        <div className="col-start-2 -mt-2 border-l-2 border-primary/50 pl-3 text-xs font-semibold leading-5 text-muted-foreground sm:col-start-auto sm:mt-0">{boundary}</div>
      </div>)}
    </div>
  </VizFrame>;
}

const RELEASE_ROWS = [
  ["Lotus", "v1.38.3 · 29d72bd", "체인 DB·RPC·F3·네트워크 설정", "이전 DB와 호환되는 실행 파일"],
  ["Curio", "v1.29.0 · 409a2ab", "HarmonyDB 구조·작업 코드·계약 접수 경로", "이전 작업을 시작하기 전 DB 사본과 기존 프로그램"],
  ["증명", "FFI·매개변수·섹터 설정", "CommD·CommR와 증명의 호환성", "전에 검증한 매개변수 묶음"],
] as const;

export function LotusReleaseBundleViz() {
  return <VizFrame
    eyebrow="2026-11-01 기준 고정 조합"
    title="함께 쓸 버전과 설정을 일부 장비에 먼저 배포한다"
    description="프로그램별로 바뀌는 상태와 시험이 실패했을 때 되돌릴 대상을 같은 줄에 적는다."
    note="Lotus v1.38.3과 Curio v1.29.0의 기능은 공식 릴리스에서 확인했다. 이 조합의 처리량과 가용성은 이 글에서 측정하지 않았다."
    documentFlow
    canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
  >
    <div className="grid grid-cols-1 gap-px bg-border p-px">
      {RELEASE_ROWS.map(([component, version, state, rollback]) => <div key={component} className="grid min-w-0 grid-cols-1 gap-px bg-border sm:grid-cols-[5rem_10rem_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="bg-background p-3"><strong className="text-xs">{component}</strong></div>
        <div className="bg-background p-3"><p className="break-words font-mono text-xs font-bold">{version}</p></div>
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">변경되는 상태</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{state}</p></div>
        <div className="bg-background p-3"><p className="text-xs text-muted-foreground">되돌릴 대상</p><p className="mt-1 break-keep text-xs font-semibold leading-5">{rollback}</p></div>
      </div>)}
    </div>
  </VizFrame>;
}

export default LotusSuiteTraceViz;
