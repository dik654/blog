import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 3절의 회사(이사는 대표이사 A 1명, 자본금 1억 원 → 1.5억 원)가
 * 시리즈 A 20억 원을 받는 날까지 지나는 고리 여섯 개: 정관 → 주총 결의 → 서명·인감 → 납입 → 변경등기 → 주주명부.
 * 근거 조문은 상법 제363조·제383조④·제416조·제423조①·제434조·제183조·제317조④·제635조①1호.
 */
const STOPS = ["정관", "결의", "서명", "납입", "등기", "명부"] as const;

type Scene = { label: string; stop: number; flow: string; paper: string; why: string; skip: string };

const SCENES: readonly Scene[] = [
  {
    label: "규칙 문서부터 확인",
    stop: 0,
    flow: "창업자 A·B → 회사 정관",
    paper: "제3자 신주배정 근거, 종류주식 근거가 있는지 확인하고 없으면 변경안",
    why: "정관에는 주주들이 미리 합의한 내용을 적는다. 범위를 벗어나면 주주총회 특별결의로 정관을 고쳐야 한다.",
    skip: "근거 없이 발행 → 나중에 발행의 효력이 다툼이 됨",
  },
  {
    label: "누가 발행을 정하나",
    stop: 1,
    flow: "주주 A·B → 회사 (이사 1명이라 이사회 대신 주총)",
    paper: "주주총회 서면결의서: 정관 변경(특별결의), 신주의 종류·수·발행가액·납입기일",
    why: "이사가 1~2명이면 이사회가 없어 신주 발행은 주주총회에서 정한다.",
    skip: "1인 이사 회사가 이사회 의사록을 냄 → 등기 신청 반려",
  },
  {
    label: "대표가 서명하고 도장을 찍음",
    stop: 2,
    flow: "대표이사 A → 투자자",
    paper: "투자 계약서에 법인 인감 날인 + 인감증명서",
    why: "인감증명서는 이 도장이 회사를 대표하는 도장임을 등기소에서 증명한 문서다.",
    skip: "결의 없이 서명 → 상대방이 권한을 의심, 다음 투자 실사에서 걸림",
  },
  {
    label: "투자자가 돈을 넣음",
    stop: 3,
    flow: "투자자 → 회사 통장 20억 원",
    paper: "주금 납입 증명, 납입기일 다음 날부터 투자자가 주주",
    why: "새 주주가 언제부터 표를 갖는지 알려면 납입기일과 납입 여부를 확인한다.",
    skip: "납입이 늦으면 결의서의 납입기일과 날짜가 어긋남",
  },
  {
    label: "공개 장부를 고침",
    stop: 4,
    flow: "회사 → 등기소 (2주 안)",
    paper: "변경등기 신청서 + 결의서 + 납입 증명. 자본금 1.5억 원, 발행주식총수 300,000주",
    why: "외부인은 공개 장부만 본다. 뒤늦게 고치면 예전 내용이 맞다고 믿고 거래하게 된다.",
    skip: "2주를 넘기면 이사 등에게 500만 원 이하 과태료",
  },
  {
    label: "주주명부와 보고를 맞춤",
    stop: 5,
    flow: "회사 → 주주명부 · 투자자 보고",
    paper: "주주명부에 투자자 100,000주, 자본금표 갱신",
    why: "다음 결의에서 누가 몇 표를 행사할지는 주주명부를 보고 센다.",
    skip: "명부와 등기부 주식 수가 다름 → 다음 라운드 실사에서 원인 추적",
  },
];

const NOTES = [
  "기존 주주가 아닌 사람에게 신주를 주려면 정관에 근거가 있어야 한다. 근거가 없으면 출석 3분의 2 이상과 전체 3분의 1 이상의 찬성으로 정관부터 고친다.",
  "자본금 10억 원 미만에 이사가 한 명이라 원래 이사회가 정할 신주 발행을 주주총회가 정한다. 주주 전원이 동의하면 모이지 않고 서면으로 결의한다.",
  "회사를 대신해 대표이사가 서명한다. 큰 계약일수록 상대방은 등록한 도장과 증명서를 함께 요구한다.",
  "돈을 낸 투자자는 납입기일 다음 날부터 주주가 된다. 이날 자본금도 바뀐다.",
  "자본금과 주식 수가 바뀌었으므로 본점 소재지 등기소에서 2주 안에 변경등기를 한다. 늦으면 이사 등 개인에게 과태료가 부과된다.",
  "등기는 외부에 공개할 기록이고 주주명부는 내부 기록이다. 두 기록이 일치해야 다음 결의나 투자 때 주식 수를 놓고 혼선을 빚지 않는다.",
] as const;

export default function DocumentChainViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="투자 한 번의 서류 사슬"
      title="고리마다 누가 누구에게 무엇을 넘기고, 빠지면 어디서 걸리는지"
      description="이사 1명에 자본금 1억 원인 회사가 20억 원을 받는다고 가정한다. 기한과 요건은 2026년 12월 기준 상법을 따랐다."
      note="등기 종류와 회사 규모에 따라 첨부서류와 공증 필요 여부가 달라 법무사와 확인한다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="정관 확인에서 주주명부 갱신까지 여섯 고리마다 오가는 서류와 빠졌을 때의 결과"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-6 gap-1" aria-label="여섯 고리">
                {STOPS.map((stop, stopIndex) => (
                  <li
                    key={stop}
                    className={`min-w-0 border px-1 py-2 text-center text-[11px] leading-4 ${
                      stopIndex === s.stop
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : stopIndex < s.stop
                          ? "border-border bg-muted/40 text-muted-foreground"
                          : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {stop}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="border-l-2 border-primary pl-3">
                  <p className="text-xs font-bold text-foreground">누가 누구에게</p>
                  <p className="mt-1 leading-6 text-foreground">{s.flow}</p>
                </div>
                <div className="border-l-2 border-primary/70 pl-3">
                  <p className="text-xs font-bold text-foreground">오가는 서류</p>
                  <p className="mt-1 leading-6 text-foreground">{s.paper}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-border p-2">
                    <p className="text-xs font-bold text-foreground">왜</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{s.why}</p>
                  </div>
                  <div className="border border-dashed border-[#b45309] p-2">
                    <p className="text-xs font-bold text-[#b45309]">빠지면</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{s.skip}</p>
                  </div>
                </div>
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
