import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 저장소(180만 줄, 8.1 GiB)가 23:10에 죽은 뒤의 40분(가정).
 * 숫자는 본문·계산 장부·연습문제와 같다: 23:15 호출(탐지 5분), 23:20 응답(5분), 23:22 선언·IC,
 * 23:35 21:00 배포 롤백, 23:50 해제(경보 35분, 지표 공백 40분).
 */
const START = 23 * 60;
const SPAN = 60;

type Role = { name: string; doing: string };
type Scene = { label: string; minute: number; roles: readonly Role[]; mark: string; bad: boolean };

const SCENES: readonly Scene[] = [
  {
    label: "23:10 저장소 죽음",
    minute: 23 * 60 + 10,
    roles: [
      { name: "저장소", doing: "180만 줄, 메모리 부족으로 재시작 반복" },
      { name: "안쪽 알림", doing: "읽을 숫자가 없어 0건" },
      { name: "바깥 감시자", doing: "신호가 끊긴 시간을 세기 시작" },
      { name: "사람", doing: "모두 잠" },
    ],
    mark: "발생 시각",
    bad: true,
  },
  {
    label: "23:15 호출",
    minute: 23 * 60 + 15,
    roles: [
      { name: "바깥 감시자", doing: "5분 무신호 → 주 온콜에게 전화" },
      { name: "호출 서비스", doing: "5분 안에 응답 없으면 부 온콜로" },
      { name: "주 온콜", doing: "전화가 울림" },
      { name: "부 온콜", doing: "잠" },
    ],
    mark: "탐지 시각 · 5분 뒤",
    bad: true,
  },
  {
    label: "23:22 선언",
    minute: 23 * 60 + 22,
    roles: [
      { name: "주 온콜", doing: "23:20 응답, SEV-2 선언, IC를 맡음" },
      { name: "부 온콜", doing: "이름으로 불려 복구 담당" },
      { name: "IC", doing: "합성 점검 확인, 주문 경로 정상" },
      { name: "공지", doing: "고객 공지 없음, 내부는 30분마다" },
    ],
    mark: "지휘가 섬",
    bad: true,
  },
  {
    label: "23:35 롤백",
    minute: 23 * 60 + 35,
    roles: [
      { name: "복구 담당", doing: "21:00 배포를 되돌림" },
      { name: "IC", doing: "시각 약속 대신 다음 소식 23:55까지" },
      { name: "저장소", doing: "새 user_id 줄이 더 들어오지 않음" },
      { name: "사람", doing: "원인보다 완화가 먼저" },
    ],
    mark: "범용 완화",
    bad: true,
  },
  {
    label: "23:50 해제",
    minute: 23 * 60 + 50,
    roles: [
      { name: "저장소", doing: "정상, 9,000줄" },
      { name: "바깥 감시자", doing: "신호 복귀, 경보 해제" },
      { name: "IC", doing: "경보 35분, 지표 공백 40분 기록" },
      { name: "주 온콜", doing: "35분 대응, 다음 날 규칙 확인" },
    ],
    mark: "해제 · 35분 경보",
    bad: false,
  },
];

const NOTES = [
  "저장소가 죽자 안쪽 규칙이 읽을 숫자가 사라져 알림이 하나도 없습니다. 바깥 감시자만 신호가 끊긴 시간을 셉니다.",
  "5분 동안 신호가 오지 않자 바깥 감시자가 주 온콜을 깨웁니다. 발생 시각과 탐지 시각이 5분 벌어졌습니다.",
  "주 온콜이 23:20에 응답하고 2분 뒤 장애를 선언합니다. 고객 영향을 모르니 높게 잡고, 직접 고치지 않고 IC를 맡습니다.",
  "원인 분석을 끝내기 전에 직전 변경인 21:00 배포를 되돌립니다. 임원에게는 끝나는 시각 대신 다음 소식 시각을 말합니다.",
  "저장소가 돌아오고 신호가 이어져 경보가 풀립니다. 경보는 35분, 숫자가 빈 구간은 40분으로 남습니다.",
] as const;

const TICKS = [0, 15, 30, 45, 60] as const;

export default function NightTimelineViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="밤 11시부터 자정까지"
      title="바깥 감시자가 깨운 뒤에는 지휘와 완화가 먼저입니다"
      description="시각과 등급은 계산을 보이려고 정한 값입니다(가정). 저장소가 죽은 원인은 3절의 user_id 라벨입니다."
      note="역할을 두 사람으로 단순화했습니다. 큰 장애에서는 기록 담당과 공지 담당을 따로 둡니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="저장소가 죽은 밤의 시각별로 누가 무엇을 하는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => {
            const left = ((s.minute - START) / SPAN) * 100;
            const gapStart = ((23 * 60 + 10 - START) / SPAN) * 100;
            const gapEnd = Math.min(left, ((23 * 60 + 50 - START) / SPAN) * 100);
            return (
              <div key={index} className="pb-3">
                <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
                <div className="relative h-8 border border-border bg-background">
                  <div
                    className="absolute top-0 h-full bg-[#b45309]/25"
                    style={{ left: `${gapStart}%`, width: `${Math.max(gapEnd - gapStart, 0)}%` }}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute top-0 h-full border-l-2 ${s.bad ? "border-[#b45309]" : "border-primary"}`}
                    style={{ left: `${left}%` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="relative mt-1 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
                  {TICKS.map((t) => (
                    <span
                      key={t}
                      className={`absolute ${t === 0 ? "" : t === 60 ? "-translate-x-full" : "-translate-x-1/2"}`}
                      style={{ left: `${(t / SPAN) * 100}%` }}
                    >
                      {t === 60 ? "24:00" : `23:${String(t).padStart(2, "0")}`}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs font-bold text-foreground">{s.mark}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {s.roles.map((r) => (
                    <div key={r.name} className="min-w-0 border border-border px-3 py-2 text-xs">
                      <span className="font-bold text-foreground">{r.name}</span>
                      <span className="text-muted-foreground"> · {r.doing}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
              </div>
            );
          })}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
