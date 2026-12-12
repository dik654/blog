import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 같은 회사(1억 원 구축 일, 연 1,200만 원 구독 고객)의 계약서 조항이
 * 일이 틀어졌을 때의 비용을 어느 쪽에 얹는지 보인다. 조항 구성은 노트 2절의 일반 관행이며 법정 기준값이 아니다.
 * 위치(0 = 우리 회사가 전부 짐, 100 = 고객이 전부 짐)는 비교용 그림이다.
 */
type Scene = { label: string; risk: string; without: number; withClause: number; clause: string; why: string };

const SCENES: readonly Scene[] = [
  {
    label: "합격 기준",
    risk: "고객이 “아직”이라며 합격을 미룸",
    without: 15,
    withClause: 55,
    clause: "SOW에 화면 목록·응답 시간·시험 항목과 검수 기한을 적음",
    why: "기준이 목록으로 있어야 합격 날짜를 다툴 근거가 우리 쪽에 생깁니다.",
  },
  {
    label: "범위",
    risk: "“이것도 해 달라”가 끝없이 붙음",
    without: 10,
    withClause: 60,
    clause: "범위 밖 요청은 변경 요청서로 금액과 일정을 따로 붙임",
    why: "늘어난 일에 값을 매기는 절차가 있어야 공짜 일이 되지 않습니다.",
  },
  {
    label: "책임 한도",
    risk: "장애 한 번에 회사 전체가 물어냄",
    without: 5,
    withClause: 50,
    clause: "직접 손해만, 총액은 직전 12개월 받은 돈까지(일반 관행)",
    why: "연 1,200만 원 고객 하나의 사고가 회사 존립을 흔들지 않게 합니다. 고의·비밀 유출은 보통 예외입니다.",
  },
  {
    label: "지식재산",
    risk: "같은 모듈을 다음 고객에게 못 팖",
    without: 20,
    withClause: 65,
    clause: "맞춤 결과물은 고객, 원래 코드는 우리 소유 + 고객 사용권",
    why: "배경 코드를 지켜야 다음 계약의 원가가 내려갑니다.",
  },
  {
    label: "서비스 수준",
    risk: "장애 손해를 놓고 금액 다툼",
    without: 25,
    withClause: 55,
    clause: "가동률 목표와 못 지켰을 때 깎아 줄 요금을 미리 정함",
    why: "깎아 줄 금액이 정해지면 손해 다툼 대신 정해진 크레딧으로 끝납니다.",
  },
  {
    label: "무상 수정",
    risk: "무상 기간에 기능 추가까지 해 줌",
    without: 20,
    withClause: 60,
    clause: "결함의 정의와 시작일(합격일)을 적고 유지보수는 유상으로 분리",
    why: "결함 수정과 기능 개선을 나눠야 무상 범위가 닫힙니다.",
  },
];

const NOTES = [
  "3절의 합격 지연이 여기서 시작됩니다. 기준이 없으면 위험은 거의 우리 쪽에 있습니다.",
  "열린 범위 문구는 일을 늘리고 값을 붙일 자리를 없앱니다.",
  "한도는 우리 실수를 덮는 방패가 아니라 사고의 크기에 끝을 두는 장치입니다. 협상은 예외 목록에서 갈립니다.",
  "지식재산을 나누지 않으면 이번 계약이 다음 계약을 막습니다.",
  "서비스 수준 약속은 공급사에게 책임 상한을 만들어 주는 효과도 있습니다.",
  "무상 수정과 유상 유지보수를 섞어 두면 무상 기간이 사실상 개발 기간이 됩니다.",
] as const;

function Bar({ title, value, tone }: { title: string; value: number; tone: string }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold text-foreground">{title}</p>
      <div className="relative mt-1 h-5 border border-border bg-background">
        <div className={`h-full ${tone}`} style={{ width: `${100 - value}%` }} />
      </div>
    </div>
  );
}

export default function ContractRiskViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="계약서 문장과 위험의 자리"
      title="조항이 없으면 위험 대부분이 공급사에 남습니다"
      description="막대는 우리 회사가 지는 몫입니다. 조항 구성은 업계 일반 관행이며 법정 기준값이 아닙니다."
      note="막대 길이는 조항이 있을 때와 없을 때를 비교하려는 그림이고 측정값이 아닙니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="계약 조항마다 일이 틀어졌을 때 비용을 누가 지는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="border border-dashed border-[#b45309] p-2">
                <p className="text-xs font-bold text-[#b45309]">틀어지는 일</p>
                <p className="mt-1 text-sm leading-6 text-foreground">{s.risk}</p>
              </div>
              <div className="mt-3 grid gap-3">
                <Bar title="조항이 없을 때 우리가 지는 몫" value={s.without} tone="bg-[#b45309]/70" />
                <Bar title="조항이 있을 때 우리가 지는 몫" value={s.withClause} tone="bg-primary/60" />
              </div>
              <div className="mt-3 border-l-2 border-primary pl-3">
                <p className="text-xs font-bold text-foreground">넣는 문장</p>
                <p className="mt-1 text-sm leading-6 text-foreground">{s.clause}</p>
              </div>
              <div className="mt-2 border-l-2 border-primary/50 pl-3">
                <p className="text-xs font-bold text-foreground">왜</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{s.why}</p>
              </div>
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
