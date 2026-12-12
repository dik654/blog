import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 2022년 판교 화재에서 "한 사람·한 곳"에 몰린 두 가지.
 * 숫자: 15:19 발화, 15:33 첫 신고(14분), 15:38 소방 도착(보도). 역할을 나눈 경우의 신고 시점은 그리지 않는다(공개 근거 없음).
 * 도구 배치는 과기정통부 조사 결과와 카카오 자체 분석을 따른다.
 */
type Lane = { who: string; steps: readonly { text: string; span: number; tone: "work" | "wait" | "call" }[] };
type Place = { item: string; a: boolean; b: boolean };

type Scene =
  | { kind: "lanes"; label: string; clock: string; lanes: readonly Lane[]; verdict: string; danger?: boolean }
  | { kind: "places"; label: string; places: readonly Place[]; verdict: string; danger?: boolean };

const SCENES: readonly Scene[] = [
  {
    kind: "lanes",
    label: "한 사람이 확인하고 신고",
    clock: "15:19 → 15:33",
    lanes: [
      {
        who: "관리자",
        steps: [
          { text: "경보", span: 1, tone: "work" },
          { text: "계단으로 지하 3층 확인", span: 6, tone: "wait" },
          { text: "119 신고", span: 2, tone: "call" },
        ],
      },
    ],
    verdict: "첫 신고까지 14분 · 그동안 바깥은 아무것도 모름",
    danger: true,
  },
  {
    kind: "lanes",
    label: "두 사람이 나눠 맡음",
    clock: "경보 직후부터",
    lanes: [
      {
        who: "현장 확인",
        steps: [
          { text: "경보", span: 1, tone: "work" },
          { text: "현장으로 내려가 확인", span: 6, tone: "wait" },
          { text: "상황 전달", span: 2, tone: "work" },
        ],
      },
      {
        who: "상황실",
        steps: [
          { text: "경보", span: 1, tone: "work" },
          { text: "신고와 전파", span: 2, tone: "call" },
          { text: "소방 맞을 준비", span: 6, tone: "work" },
        ],
      },
    ],
    verdict: "신고가 확인을 기다리지 않음",
  },
  {
    kind: "places",
    label: "데이터는 두 곳, 깨우는 도구는 한 곳",
    places: [
      { item: "서비스 데이터", a: true, b: true },
      { item: "대기 시스템을 깨우는 운영 도구", a: true, b: false },
      { item: "사내 계정 인증 · 배포 · 위키", a: true, b: false },
      { item: "감시와 분석 도구", a: true, b: false },
      { item: "사용자 상태 캐시", a: true, b: false },
    ],
    verdict: "불난 건물이 꺼지자 대기 쪽을 깨울 손이 없음",
    danger: true,
  },
  {
    kind: "places",
    label: "도구도 다른 곳에 둠",
    places: [
      { item: "서비스 데이터", a: true, b: true },
      { item: "대기 시스템을 깨우는 운영 도구", a: true, b: true },
      { item: "사내 계정 인증 · 배포 · 위키", a: true, b: true },
      { item: "감시와 분석 도구", a: true, b: true },
      { item: "사용자 상태 캐시", a: true, b: true },
    ],
    verdict: "한 건물이 꺼져도 다른 건물에서 깨울 수 있음",
  },
];

const NOTES = [
  "2022년 판교 화재에서 관리자는 계단으로 지하 3층에 내려가 확인한 뒤 신고했고, 첫 신고는 발화 14분 뒤였습니다. 확인과 신고를 한 사람이 차례로 했기 때문입니다.",
  "한 사람이 내려가는 동안 다른 사람이 상황실에서 신고와 전파를 맡으면 신고는 확인을 기다리지 않습니다. 몇 분이 줄었을지는 공개 근거가 없어 그리지 않았습니다.",
  "정부 조사에 따르면 서비스 데이터는 두 센터에 있었지만 대기 쪽을 깨우는 운영 도구는 판교 안에서만 이중화돼 있었습니다. 카카오는 인증, 배포, 위키, 감시 도구도 그랬다고 밝혔습니다.",
  "카카오는 사고 뒤 운영 도구의 센터 간 이중화를 마쳤다고 밝혔습니다. 복구에 쓰는 도구는 복구 대상과 다른 곳에 있어야 쓸 수 있습니다.",
] as const;

function toneClass(tone: "work" | "wait" | "call") {
  if (tone === "call") return "border-primary bg-primary/20 font-bold text-foreground";
  if (tone === "wait") return "border-border bg-muted/40 text-muted-foreground";
  return "border-border text-foreground";
}

export default function SplitRolesViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="판교 화재에서 한쪽에 몰린 두 가지"
      title="확인과 신고를 한 사람이, 데이터와 깨우는 도구를 한 곳이 맡으면 둘이 함께 멈춥니다"
      description="시각과 도구 배치는 2022년 정부 조사 결과 보도와 카카오의 자체 분석을 따릅니다. 역할을 나눈 장면은 원리를 보이려는 그림입니다."
      note="칸 길이는 순서만 보여 주며 실제 분 단위 비례가 아닙니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="확인과 신고, 데이터와 운영 도구가 한쪽에 몰렸을 때와 나눴을 때 비교"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              {s.kind === "lanes" ? (
                <div className="grid gap-3">
                  <p className="text-xl font-bold tabular-nums text-foreground">{s.clock}</p>
                  {s.lanes.map((lane) => (
                    <div key={lane.who}>
                      <p className="mb-1 text-xs font-bold text-muted-foreground">{lane.who}</p>
                      <div className="grid grid-cols-9 gap-1">
                        {lane.steps.map((step) => (
                          <span
                            key={step.text}
                            className={`border px-1.5 py-1.5 text-[11px] leading-4 ${toneClass(step.tone)}`}
                            style={{ gridColumn: `span ${step.span} / span ${step.span}` }}
                          >
                            {step.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-1.5 text-xs">
                  <div className="grid grid-cols-[minmax(0,1fr)_4rem_4rem] gap-1.5 font-bold text-muted-foreground">
                    <span>무엇</span>
                    <span className="text-center">판교</span>
                    <span className="text-center">다른 센터</span>
                  </div>
                  {s.places.map((p) => (
                    <div key={p.item} className="grid grid-cols-[minmax(0,1fr)_4rem_4rem] gap-1.5">
                      <span className="border border-border px-2 py-1 text-foreground">{p.item}</span>
                      <span className={`border px-2 py-1 text-center ${p.a ? "border-primary bg-primary/15" : "border-border"}`}>
                        {p.a ? "있음" : "없음"}
                      </span>
                      <span
                        className={`border px-2 py-1 text-center ${
                          p.b ? "border-primary bg-primary/15" : "border-[#b45309] text-[#b45309]"
                        }`}
                      >
                        {p.b ? "있음" : "없음"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.verdict}
              </p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
