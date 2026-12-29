import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "조건 고정",
  "같은 연산 재생",
  "경계 변화 검사",
  "중간 종료",
  "다시 열어 대조",
  "결정과 되돌리기",
] as const;

const NOTES = [
  "한 실행 기록표에 소스 커밋과 페이지 형식, 비교 규칙과 중복 키 처리, 점유율, 동기화 방식, 파일 시스템과 장비, 작업 순서를 정해 둔다.",
  "색인과 독립된 정렬 맵에 삽입과 삭제, 단건 및 범위 조회를 같은 순서로 준다. 색인과 대조표는 서로 다른 프로그램이 만든다.",
  "빈 경우와 용량의 앞뒤, 뿌리가 한 층 높아지는 경우를 본다. 삭제 뒤에 재분배와 병합, 뿌리 줄이기를 지원하면 그 경우도 확인한다.",
  "페이지를 쓰고 부모와 연결할 때, 뿌리와 메타데이터, 빈 페이지 목록을 반영할 때 전후를 나눠 살핀다. 별도 환경의 시험 프로그램만 종료한다. 운영 자료는 쓰지 않는다.",
  "다시 연 뒤 단건과 범위 조회 결과를 대조하고 페이지 구조도 확인한다. PostgreSQL의 amcheck를 추가해도 모든 손상을 찾아낸다고 보장할 수는 없다.",
  "정확성과 복구가 확인된 경우에만 페이지 읽기와 쓰기, 높이와 공간, p50과 p99를 비교한다. 결과가 없으면 설계 결정 기록(ADR)은 제안 단계이며 우열은 미측정이다.",
] as const;

const OUTPUTS = [
  ["실행 기록표", "bplus-run-v1", "판정", "비교 조건 고정"],
  ["작업 기록", "ops-017 · seed 23", "판정", "색인 ↔ 대조표"],
  ["입력 경계", "용량+1 · 뿌리 분할", "판정", "불변식 검사"],
  ["종료 지점", "부모 연결 직전", "판정", "재시작 대기"],
  ["다시 열기", "단건·범위·연결", "판정", "결과 미측정"],
  ["시험 결과", "정확성 → 비용", "판정", "제안 단계"],
] as const;

export default function BplusValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false });
  const active = scenes.active;
  const output = OUTPUTS[active];

  return (
    <VizFrame
      eyebrow="페이지를 연결하는 구조와 조회 결과"
      title="같은 작업을 실행하고 도중에 종료한 뒤 다시 열어 본다"
      description="파일에서 연결을 복원할 수 있는지, 원래 키와 범위를 읽을 수 있는지 확인한 뒤에 성능을 잰다."
      note="그림의 식별자는 설명용 예시다. 대상 환경에서 작업 수와 자료량, 장비와 통과 기준을 아직 정하지 않았다. 측정 결과도 없다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-bplus-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="B+ 트리의 조건을 고정하고 작업과 복구를 시험해 결정의 근거를 남기는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="B+ 트리 검증의 여섯 단계">
          {SCENES.map((label, index) => (
            <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-2 sm:hidden">
          <section className="min-w-0 border border-border bg-background p-3" aria-label="시험에서 기록을 담당하는 곳">
            <p className="text-[10px] font-bold text-muted-foreground">기록 항목과 담당</p>
            <div className="mt-2 grid min-h-20 grid-cols-2 gap-px bg-border p-px text-[10px] leading-4">
              <div className="min-w-0 bg-background p-2"><strong className="block text-xs">시험 프로그램</strong><span className="text-muted-foreground">조건과 작업, 결과</span></div>
              <div className="min-w-0 bg-background p-2"><strong className="block text-xs">시험 대상</strong><span className="text-muted-foreground">페이지 연결과 파일</span></div>
              <div className="min-w-0 bg-background p-2"><strong className="block text-xs">대조표</strong><span className="text-muted-foreground">단건과 범위의 기대 결과</span></div>
              <div className="min-w-0 bg-background p-2"><strong className="block text-xs">수집기</strong><span className="text-muted-foreground">읽기 전용 원자료</span></div>
            </div>
          </section>

          <section className="min-w-0 border border-border bg-background p-3" aria-label="현재 단계의 입력과 판정">
            <p className="text-[10px] font-bold text-muted-foreground">현재 단계의 증거</p>
            <div className="mt-2 grid grid-cols-2 gap-px bg-border p-px">
              <div className="min-w-0 bg-background p-2">
                <span className="text-[9px] font-bold text-muted-foreground">{output[0]}</span>
                <p className="mt-1 break-all font-mono text-[10px] font-bold leading-4">{output[1]}</p>
              </div>
              <div className="min-w-0 bg-background p-2">
                <span className="text-[9px] font-bold text-muted-foreground">{output[2]}</span>
                <p className="mt-1 break-keep text-xs font-black leading-4">{output[3]}</p>
              </div>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px text-center" style={{ visibility: active >= 2 ? "visible" : "hidden" }} aria-hidden={active < 2}>
              <div className="bg-background px-1 py-1.5"><span className="block text-[9px] text-muted-foreground">단건</span><strong className="block text-[10px]">대조</strong></div>
              <div className="bg-background px-1 py-1.5"><span className="block text-[9px] text-muted-foreground">범위</span><strong className="block text-[10px]">대조</strong></div>
              <div className="bg-background px-1 py-1.5"><span className="block text-[9px] text-muted-foreground">연결</span><strong className="block text-[10px] text-primary">검사</strong></div>
            </div>
          </section>
        </div>

        <div className="mt-3 hidden gap-px bg-border p-px sm:grid sm:grid-cols-2">
          <section className="min-w-0 bg-background p-4" aria-label="시험에서 기록을 담당하는 곳">
            <p className="text-[10px] font-bold text-muted-foreground">기록 항목과 담당</p>
            <div className="mt-3 grid gap-px bg-border p-px text-xs leading-5">
              <div className="bg-background px-3 py-2.5"><strong>시험 프로그램</strong><span className="ml-2 text-muted-foreground">조건과 작업, 결과</span></div>
              <div className="bg-background px-3 py-2.5"><strong>시험 대상</strong><span className="ml-2 text-muted-foreground">페이지 연결과 파일</span></div>
              <div className="bg-background px-3 py-2.5"><strong>대조표</strong><span className="ml-2 text-muted-foreground">단건과 범위의 기대 결과</span></div>
              <div className="bg-background px-3 py-2.5"><strong>수집기</strong><span className="ml-2 text-muted-foreground">읽기 전용 원자료</span></div>
            </div>
          </section>

          <section className="min-h-56 min-w-0 bg-background p-4" aria-label="현재 단계의 입력과 판정">
            <p className="text-[10px] font-bold text-muted-foreground">현재 단계의 증거</p>
            <div className="mt-3 border-y border-border py-3">
              <span className="text-[9px] font-bold text-muted-foreground">{output[0]}</span>
              <p className="mt-1 break-all font-mono text-xs font-bold">{output[1]}</p>
            </div>
            <div className="border-b border-border py-3">
              <span className="text-[9px] font-bold text-muted-foreground">{output[2]}</span>
              <p className="mt-1 break-keep text-sm font-black">{output[3]}</p>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center" style={{ visibility: active >= 2 ? "visible" : "hidden" }} aria-hidden={active < 2}>
              <div className="bg-background px-2 py-2"><span className="block text-[9px] text-muted-foreground">단건</span><strong className="mt-1 block text-xs">대조</strong></div>
              <div className="bg-background px-2 py-2"><span className="block text-[9px] text-muted-foreground">범위</span><strong className="mt-1 block text-xs">대조</strong></div>
              <div className="bg-background px-2 py-2"><span className="block text-[9px] text-muted-foreground">연결</span><strong className="mt-1 block text-xs text-primary">검사</strong></div>
            </div>
          </section>
        </div>

        <StableSceneStack
          active={active}
          scenes={NOTES.map((note, index) => (
            index === active
              ? <p key={index} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
              : <p key={index} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
          ))}
        />

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["고정", "재생", "경계", "종료", "대조", "결정"]}
          playLabel="B+ 트리 검증 과정 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
