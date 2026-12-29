import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "조건 고정",
  "입력 재생",
  "중간 종료",
  "복구 대조",
  "비용 측정",
  "결정 기록",
] as const;

const NOTES = [
  "실행 기록표에 엔진의 소스 커밋과 설정 전체, 파일 시스템과 장치, 자료 요약값과 시드를 적는다. 바꿀 항목을 제외한 나머지 조건을 맞춘다.",
  "덮어쓰기와 삭제, 단건과 범위 조회, 요청이 몰리는 구간을 섞은 작업 기록을 준비한다. 입력 순서까지 기준과 후보에서 같아야 한다.",
  "WAL의 동기화 전후와 메모리 표 동결, 정렬 파일 생성, 병합 결과 적용 시점에 시험용 프로그램만 종료한다. 운영 장비에서는 하지 않는다.",
  "다시 연 뒤 모든 키와 삭제 내역을 독립 대조표와 비교한다. 작업 순서를 재현해 시점별 결과도 확인한다. 하나라도 다르면 성능 비교를 멈춘다.",
  "정확성을 확인한 뒤에만 같은 기간의 WAL과 파일 생성, 병합에 든 바이트를 잰다. L0 파일 수, 병합 대기량, 쓰기 지연, p50과 p99, 복구 시간도 잰다.",
  "측정값과 실패 기록, 선택 이유와 되돌릴 설정을 설계 결정 기록(ADR)에 적는다. 실행 전에는 제안 단계다. 어느 설정이 더 나은지는 아직 측정하지 않았다.",
] as const;

const STAGE_OUTPUT = [
  ["입력", "manifest-v1", "상태", "비교 가능"],
  ["입력", "ops-v3 · seed 17", "상태", "두 설정으로 실행"],
  ["입력", "종료 지점 k-04", "상태", "재시작 대기"],
  ["입력", "oracle-v2", "상태", "값과 시점별 답 대조"],
  ["입력", "같은 관측 구간", "상태", "측정값 기록"],
  ["입력", "검증 기록", "상태", "제안 또는 채택"],
] as const;

export default function LsmValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false });
  const active = scenes.active;
  const output = STAGE_OUTPUT[active];

  return (
    <VizFrame
      eyebrow="같은 입력으로 두 설정 비교"
      title="다시 열어 복구 결과가 같은지 확인한 뒤 비용을 비교한다"
      description="실험 기록표에서 설정을 결정할 때까지 여섯 장면을 따라간다."
      note="실행 번호와 입력 예시는 설명을 위해 정했다. 대상 장비에서 자료량과 후보 설정, 성능과 복구 결과를 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-lsm-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="LSM 설정을 고정하고 장애 복구와 비용을 검증해 결정 기록으로 남기는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="LSM 검증의 여섯 단계">
          {SCENES.map((label, index) => (
            <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-2">
          <section className="min-w-0 bg-background p-4" aria-label="고정된 비교 대상">
            <p className="text-[10px] font-bold text-muted-foreground">고정된 비교 대상</p>
            <div className="mt-3 grid gap-px bg-border p-px text-xs">
              <div className="bg-background px-3 py-2.5"><strong>기준</strong><span className="ml-2 text-muted-foreground">profile-a</span></div>
              <div className="bg-background px-3 py-2.5"><strong>후보</strong><span className="ml-2 text-muted-foreground">profile-b</span></div>
              <div className="bg-background px-3 py-2.5"><strong>RocksDB</strong><span className="ml-2 font-mono text-muted-foreground">2dc6bc5</span></div>
              <div className="bg-background px-3 py-2.5"><strong>자료</strong><span className="ml-2 text-muted-foreground">같은 순서와 시드, 장비</span></div>
            </div>
          </section>

          <section className="min-h-72 min-w-0 bg-background p-4" aria-label="현재 단계의 입력과 출력">
            <p className="text-[10px] font-bold text-muted-foreground">현재 단계의 증거</p>
            <div className="mt-3 border-y border-border py-3">
              <span className="text-[9px] font-bold text-muted-foreground">{output[0]}</span>
              <p className="mt-1 break-all font-mono text-xs font-bold">{output[1]}</p>
            </div>
            <div className="border-b border-border py-3">
              <span className="text-[9px] font-bold text-muted-foreground">{output[2]}</span>
              <p className="mt-1 break-keep text-sm font-black">{output[3]}</p>
            </div>
            {active >= 3 ? (
              <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center">
                <div className="bg-background px-2 py-2"><span className="block text-[9px] text-muted-foreground">값</span><strong className="mt-1 block text-xs">대조</strong></div>
                <div className="bg-background px-2 py-2"><span className="block text-[9px] text-muted-foreground">시점별 답</span><strong className="mt-1 block text-xs">대조</strong></div>
                <div className="bg-background px-2 py-2"><span className="block text-[9px] text-muted-foreground">결과</span><strong className="mt-1 block text-xs text-primary">미측정</strong></div>
              </div>
            ) : null}
          </section>
        </div>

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
          controlLabels={["고정", "재생", "종료", "대조", "측정", "결정"]}
          playLabel="LSM 검증 과정 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
