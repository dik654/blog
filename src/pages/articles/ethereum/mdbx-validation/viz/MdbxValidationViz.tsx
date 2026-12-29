import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "시험 조건",
  "정상 기록",
  "중단 시점",
  "다시 연 세대",
  "공간과 순서",
  "채택 여부",
] as const;

const NOTES = [
  "실행 기록표에 libmdbx v0.14.3의 소스 커밋 f7a3a93과 빌드 옵션을 적는다. 동기화 설정과 페이지 크기, 파일을 연결할 범위, 파일 시스템과 마운트 옵션, 저장 장치의 캐시, 작업 순서와 대조표의 요약값을 고정한다.",
  "같은 쓰기 작업을 시험 대상과 별도로 정렬한 다중 맵에 넣는다. 기록을 확정할 때의 반환값과 트랜잭션 번호, 키와 DUPSORT 결과를 남긴다. 정상 실행 결과부터 일치해야 중단 시험의 결과를 해석할 수 있다.",
  "새 페이지 기록과 메타데이터 공개, 동기화 호출 전후에 격리한 시험 프로그램만 멈춘다. 정전까지 확인하려면 별도로 안전한 장비나 가상 환경에서 시험한다.",
  "다시 열 때 선택한 번호와 뿌리, 그 뿌리에서 찾은 모든 행을 대조표 및 확정 내역과 비교한다. 이 예에서는 100번과 101번 중 한 세대의 결과여야 한다. 성공으로 응답한 기록의 손실은 설정별 보장 범위와 대조한다.",
  "오랫동안 읽느라 페이지를 회수하지 못할 때와 공간이나 읽기 등록 칸이 부족할 때, 쓰기가 밀릴 때를 시험한다. DUPSORT에서는 바이트를 쓰고 비교하는 규칙을 점검한다.",
  "정확성 및 복구 조건을 지킨 실행끼리 확정과 동기화에 걸린 시간, 페이지 폴트와 RSS, 연결 범위의 증가량과 p99를 비교한다. 측정 전에는 제안으로 남긴다. 되돌릴 자료와 다시 요청을 받을 조건도 함께 적는다.",
] as const;

const Meta = ({
  id,
  txid,
  root,
  selected = false,
  unknown = false,
}: {
  id: string;
  txid: string;
  root: string;
  selected?: boolean;
  unknown?: boolean;
}) => (
  <div className={`border bg-background p-3 ${selected ? "border-primary" : unknown ? "border-dashed border-amber-500/70" : "border-border"}`}>
    <div className="flex items-center justify-between gap-2">
      <strong className="font-mono text-[10px]">메타 {id}</strong>
      <span className={`text-[9px] font-bold ${selected ? "text-primary" : "text-muted-foreground"}`}>{selected ? "선택" : unknown ? "검사 필요" : "후보"}</span>
    </div>
    <p className="mt-2 font-mono text-xs font-black">{txid}번 · 뿌리 {root}</p>
  </div>
);

const Metric = ({ label, value }: { label: string; value: string }) => (
  <div className="min-w-0 bg-background p-2 text-center">
    <span className="block text-[9px] font-bold text-muted-foreground">{label}</span>
    <strong className="mt-1 block break-keep text-[10px] leading-4">{value}</strong>
  </div>
);

export default function MdbxValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6800, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="기록 확정과 다시 열기"
      title="A를 쓴 뒤 중간에 멈추고 다시 연 세대를 확인한다"
      description="MDBX의 판본이나 동기화 설정을 바꾸기 전에 남겨야 할 기록을 순서대로 살핀다."
      note="트랜잭션 번호와 중단 시점은 시험 방법을 설명하는 예다. 대상 환경의 복구와 성능은 아직 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-mdbx-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="MDBX 시험 조건을 고정하고 기록을 확정하는 도중에 멈춘 뒤 다시 열어 복구와 비용을 확인하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="MDBX 검증의 여섯 단계">
          {SCENES.map((label, index) => (
            <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong>
            </div>
          ))}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[19rem] border border-border bg-background p-3 sm:min-h-[17rem] sm:p-5" aria-label="현재 MDBX 검증 상태">
              {step === 0 ? (
                <div className="grid min-h-[14rem] grid-cols-2 content-center gap-px bg-border p-px">
                  {[
                    ["소스", "v0.14.3 · f7a3a93"],
                    ["빌드", "mdbx_chk -V 결과"],
                    ["내구성", "동기화 설정과 파일 시스템, 마운트"],
                    ["저장 환경", "장치와 캐시, 가상 전원 조건"],
                    ["입력", "작업과 대조표의 요약값, 시드"],
                    ["페이지 설정", "페이지 크기와 연결 범위의 하한과 현재 값, 상한"],
                  ].map(([label, value]) => (
                    <div key={label} className="min-w-0 bg-background p-3">
                      <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
                      <p className="mt-1 break-all font-mono text-[10px] font-bold leading-4">{value}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {step === 1 ? (
                <div className="grid min-h-[14rem] content-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center">
                  <div className="border border-border p-3">
                    <span className="text-[9px] font-bold text-muted-foreground">시험 대상 · MDBX</span>
                    <p className="mt-2 font-mono text-xs font-black">A=new → 101번 확정</p>
                    <div className="mt-3"><Meta id="B" txid="101" root="p2" selected /></div>
                  </div>
                  <span className="hidden text-center font-black text-primary sm:block">대조</span>
                  <div className="border border-border p-3">
                    <span className="text-[9px] font-bold text-muted-foreground">독립 대조표 · 정렬한 다중 맵</span>
                    <p className="mt-2 font-mono text-xs font-black">A=new · 요약값 7c…e1</p>
                    <p className="mt-3 border-y border-border py-3 text-xs font-bold">확정 내역 · 101번</p>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid min-h-[14rem] content-center gap-3">
                  <div className="grid grid-cols-3 gap-px bg-border p-px text-center text-[10px] leading-4">
                    <div className="bg-background p-3"><strong className="block">01 · 기록</strong><span className="mt-1 block text-muted-foreground">52·18·2 작성</span></div>
                    <div className="bg-background p-3"><strong className="block">02 · 공개</strong><span className="mt-1 block text-muted-foreground">101번과 뿌리 2</span></div>
                    <div className="bg-background p-3"><strong className="block">03 · 동기화</strong><span className="mt-1 block text-muted-foreground">장치에 내보내기</span></div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {["기록 직후", "공개 전후", "동기화 전후"].map((label, index) => (
                      <div key={label} className={`border p-3 ${index === 1 ? "border-amber-500/70" : "border-border"}`}>
                        <span className="text-[9px] font-bold text-muted-foreground">중단 지점 {index + 1}</span>
                        <strong className="mt-2 block text-xs">{label}</strong>
                      </div>
                    ))}
                  </div>
                  <p className="border-y border-border py-3 text-center text-xs font-bold">격리한 시험 프로그램만 멈춘다. 운영 자료나 실제 장치의 전원은 건드리지 않는다.</p>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid min-h-[14rem] content-center gap-4">
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Meta id="A" txid="100" root="p1" />
                    <Meta id="B" txid="101" root="p2" selected />
                    <Meta id="C" txid="102?" root="p?" unknown />
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-border p-px">
                    <Metric label="선택한 세대" value="tx101" />
                    <Metric label="모든 행" value="대조표 확인" />
                    <Metric label="세대 혼합" value="기각" />
                  </div>
                  <p className="text-center text-xs leading-5 text-muted-foreground">선택한 메타데이터와 그 뿌리에서 읽은 전체 행이 같은 세대여야 한다.</p>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="grid min-h-[14rem] grid-cols-2 content-center gap-px bg-border p-px">
                  {[
                    ["긴 읽기", "가장 오래된 읽기 유지 → 회수 지연 → 연결 범위 증가"],
                    ["공간 부족", "상한에 닿아 쓰기 실패 → 안전하게 재시도"],
                    ["읽기 등록 칸", "빈칸 부족과 효력이 끝난 등록, 프로세스의 생존 여부"],
                    ["쓰기 경합", "한 번에 한 작업만 기록 → 대기 시간과 시간 초과 확인"],
                    ["DUPSORT", "변환과 비교 규칙, 중복 값 추가와 삭제, 커서 순서"],
                    ["빌드 호환성", "잠금 형식과 libc, 프로세스와 컨테이너의 제약"],
                  ].map(([title, body]) => (
                    <div key={title} className="bg-background p-3">
                      <strong className="text-xs">{title}</strong>
                      <p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {step === 5 ? (
                <div className="grid min-h-[14rem] content-center gap-3">
                  <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">
                    <Metric label="정확성" value="행과 커서, 세대" />
                    <Metric label="복구" value="다시 열기와 RPO·RTO" />
                    <Metric label="공간" value="RSS와 연결 범위, 읽은 시간" />
                    <Metric label="지연" value="확정과 동기화, p99" />
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-border p-px">
                    <div className="bg-background p-3"><span className="text-[9px] text-muted-foreground">상태</span><strong className="mt-1 block text-sm">제안</strong></div>
                    <div className="bg-background p-3"><span className="text-[9px] text-muted-foreground">채택</span><strong className="mt-1 block break-keep text-xs">모든 시험과 목표 충족</strong></div>
                    <div className="bg-background p-3"><span className="text-[9px] text-muted-foreground">되돌리기</span><strong className="mt-1 block break-keep text-xs">이전 프로그램과 자료</strong></div>
                  </div>
                  <p className="border-y border-border py-3 text-center text-xs font-bold">원자료와 실행 기록표, 대조표와의 차이, 되돌린 기록을 한 실행 번호로 연결한다.</p>
                </div>
              ) : null}
            </section>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={NOTES.map((note, index) => (
            index === active
              ? <p key={index} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
              : <p key={index} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
          ))}
        />

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["고정", "기준", "중단", "재실행", "경계", "결정"]}
          playLabel="MDBX 검증 과정 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
