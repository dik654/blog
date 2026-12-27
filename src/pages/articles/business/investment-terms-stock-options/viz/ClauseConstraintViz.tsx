import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 3절의 회사(창업팀 800,000주 80%, 투자자 200,000주 20%, 주당 10,000원)의 계약서를
 * 조항별로 "투자자가 막으려는 일 / 회사·창업자가 치르는 값 / 협상할 숫자"로 나눈다.
 * 리픽싱 장면의 숫자는 본문 계산 장부와 같다: 다음 투자 주당 8,000원·100,000주 →
 * 전환 주식 조정 없음 200,000주, 가중평균 약 203,704주, 풀 래칫 250,000주.
 * 마지막 장면은 벤처투자법 제14·27·39·52조(연대책임 금지)와 제52조의2(2027.3.30. 시행).
 */
type Bar = { name: string; shares: number };
type Scene = { label: string; blocks: string; cost: string; numbers: string; bars?: readonly Bar[] };

const BAR_MAX = 250000;

const SCENES: readonly Scene[] = [
  {
    label: "동의권",
    blocks: "20%로는 주주총회에서 못 막는 희석과 자산 유출",
    cost: "새 주식, 옵션, 합병, 차입마다 서면 동의를 기다림",
    numbers: "항목 목록 · 금액 기준 · 회신 기한 · 무응답 처리",
  },
  {
    label: "우선매수와 공동매도",
    blocks: "모르는 주주의 등장, 창업자 혼자 좋은 값에 빠지기",
    cost: "창업자 구주 매각이 통지와 행사 기간 동안 묶임",
    numbers: "행사 기간(예: 30일, 가정) · 대상 거래 · 포기서 절차",
  },
  {
    label: "동반매도청구",
    blocks: "펀드 만기 안에 팔 길이 막히는 일",
    cost: "조건이 되면 창업자 주식까지 팔려 경영권이 넘어감",
    numbers: "발동 기한 · 최저 매각 가격 · 발동에 필요한 투자자 비율",
  },
  {
    label: "리픽싱",
    blocks: "회사 가치를 높게 본 위험을 혼자 지는 일",
    cost: "다운라운드 때 투자자 전환 주식이 늘어 창업팀이 더 희석",
    numbers: "가중평균인지 풀 래칫인지 · 하한 · 발동 사유",
    bars: [
      { name: "조정 없음 200,000주", shares: 200000 },
      { name: "가중평균 약 203,704주", shares: 203704 },
      { name: "풀 래칫 250,000주", shares: 250000 },
    ],
  },
  {
    label: "상환과 되사기 청구",
    blocks: "돌려받을 길이 없는 상태로 만기를 맞는 일",
    cost: "위반 시 원금과 이자, 위약벌 청구(3절의 28.45억 원)",
    numbers: "상환 개시 시점 · 이율 · 위약벌 비율과 대상 행위",
  },
  {
    label: "경업금지",
    blocks: "핵심 사람과 기술이 경쟁사로 빠져나가는 일",
    cost: "창업자가 떠난 뒤 일정 기간 같은 사업을 못 함",
    numbers: "기간 · 지역 · 범위 · 해임으로 떠난 경우 포함 여부",
  },
  {
    label: "법이 막은 선",
    blocks: "펀드 투자자도 넘을 수 없는 조건",
    cost: "회사 의무를 창업자에게 연대시키기 금지(예외 다섯 가지)",
    numbers: "2027.3.30.부터 불공정 조건 네 가지는 그 부분만 무효",
  },
];

const NOTES = [
  "지분 20%인 투자자는 주주총회 표결로 결정을 막기 어렵다. 그래서 정해진 일을 하기 전에 투자자의 서면 동의를 받기로 계약한다.",
  "창업자는 주식을 팔기 전에 투자자에게 알린다. 투자자는 같은 조건으로 먼저 사거나 함께 팔 수 있다.",
  "이때는 반대로 투자자가 매각을 요구한다. 상장 기한을 넘기는 등 정해진 조건을 충족하면 창업자 주식까지 함께 팔라고 할 수 있다.",
  "다음 투자 단가가 8,000원이면 앞선 투자자의 전환 주식이 늘어난다. 방식에 따라 약 3,704주 또는 50,000주가 늘어난다.",
  "회사는 배당가능이익 한도 안에서만 상환할 수 있다. 그래서 투자자는 계약에 되사기 청구와 위약벌 조항을 함께 둔다.",
  "창업자가 경쟁 사업을 하는 것을 막는다. 금지 범위가 지나치게 넓으면 효력을 두고 다툼이 생긴다.",
  "펀드 형태의 투자자는 원칙적으로 회사의 의무를 창업자에게 함께 지울 수 없다. 2차 해설에 따르면 2027년 3월 30일 시행 뒤 맺는 계약에서 상장 실패를 이유로 허용 범위를 넘는 리픽싱을 정해도 그 부분만 무효가 된다.",
] as const;

function Cell({ title, body }: { title: string; body: string }) {
  return (
    <div className="min-w-0 border border-border p-3">
      <p className="text-xs font-bold text-foreground">{title}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p>
    </div>
  );
}

export default function ClauseConstraintViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="조항 일곱 장"
      title="투자자가 요구하는 조건에 따라 회사가 받는 제약도 달라진다"
      description="3절의 회사(창업팀 80%, 투자자 20%)다. 행사 기간 30일과 다음 투자 단가 8,000원은 가정이다."
      note="리픽싱 막대는 투자자의 우선주를 보통주로 바꿀 때 받는 주식 수를 나타낸다. 끝은 250,000주다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="투자계약 조항마다 막으려는 일과 회사가 치르는 값"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <Cell title="투자자가 막으려는 일" body={s.blocks} />
                <Cell title="회사와 창업자가 치르는 값" body={s.cost} />
                <Cell title="협상할 숫자" body={s.numbers} />
              </div>
              <div className="mt-4 min-h-24 space-y-2">
                {s.bars ? (
                  s.bars.map((bar) => (
                    <div key={bar.name}>
                      <div className="h-4 w-full border border-border bg-background">
                        <div
                          className="h-full bg-[#b45309]/70"
                          style={{ width: `${(bar.shares / BAR_MAX) * 100}%` }}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{bar.name}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground">지분표가 그대로여도 이 조항에 따라 회사가 할 수 있는 일이 달라진다.</p>
                )}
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
