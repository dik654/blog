import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 직원 25명 소기업(가정)이 만난 세 사업(1,800만·8,000만·5억 원, 가정)과
 * 금액과 무관한 인증·지정 경로를 국가계약법 시행령 제26조 제1항의 구간에 놓는다.
 */
const BANDS = ["2,000만 원 이하", "1억 원 이하", "그 위", "금액 무관"] as const;

type Scene = { label: string; band: number; deal: string; who: string; why: string; result: string; caution: string };

const SCENES: readonly Scene[] = [
  {
    label: "홈페이지 개선 1,800만 원",
    band: 0,
    deal: "추정가격 1,800만 원(가정)",
    who: "회사 자격을 묻지 않음",
    why: "소액 계약까지 경쟁을 거치면 절차에 드는 비용이 사업 금액보다 커질 수 있다(해석).",
    result: "경쟁 없이 계약 가능",
    caution: "경쟁 없이 계약할 수 있지만 기관이 경쟁을 골라도 된다.",
  },
  {
    label: "데이터 화면 8,000만 원",
    band: 1,
    deal: "추정가격 8,000만 원(가정)",
    who: "소기업·소상공인, 여성기업, 장애인기업, 사회적기업 등",
    why: "작은 회사와 정책 대상 기업도 공공 사업에 참여할 수 있게 하려는 구간이다(해석).",
    result: "소기업이라 경쟁 없이 계약 가능",
    caution: "유효한 자격 확인서가 필요하다. 대기업은 이 구간에서도 경쟁을 거친다.",
  },
  {
    label: "업무 시스템 5억 원",
    band: 2,
    deal: "예산 5.5억 원, 투찰 5억 원(가정)",
    who: "누구나 경쟁, 소프트웨어는 협상 방식 우선",
    why: "최저가만으로는 품질을 보장하기 어려워 기술부터 평가한다.",
    result: "기술 76.5점(배점 90점 가정) 이상이어야 협상",
    caution: "입찰금액의 5% 이상을 맡긴다. 이 예에서는 2,500만 원이다.",
  },
  {
    label: "인증·지정 제품",
    band: 3,
    deal: "품질 인증, 우수 제품, 혁신 제품, 선정된 클라우드 서비스",
    who: "인증이나 지정을 받은 회사",
    why: "정부가 이미 검증한 제품을 기관이 매번 다시 경쟁에 부치지 않아도 된다.",
    result: "금액과 무관하게 경쟁 없이 계약 근거",
    caution: "인증을 근거로 계약할 수 있는 기간은 유효기간 안에서 최대 6년이다. 매출 계획에도 인증 만료일을 반영한다.",
  },
];

const NOTES = [
  "2,000만 원 이하인 물품·용역은 시행령 제26조 제1항 제5호 가목2에서 정한 구간이다. 회사의 특정 자격을 따지지 않고 경쟁 없이 계약할 수 있다.",
  "2,000만 원 초과 1억 원 이하에서는 회사의 자격을 본다. 이 회사는 소기업이라 8,000만 원 사업도 경쟁 없이 계약할 수 있다.",
  "1억 원을 넘는 이 사업은 경쟁을 거친다. 소프트웨어 진흥법 제49조에 따라 기술 평가 비중이 큰 협상 방식이 우선이다.",
  "인증과 지정에 따라 금액과 관계없이 경쟁을 생략할 수 있다. 유효기간이 끝나면 그 근거도 사라진다.",
] as const;

export default function RouteChoiceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="공공에 파는 길"
      title="금액과 회사 자격, 제품 인증에 따라 계약 방식이 달라진다"
      description="국가계약법 시행령 제26조 제1항(2026.12.10. 시행)을 따랐다. 사업 금액과 회사 규모는 가정이다."
      note="5,000만 원 이하 구간(청년창업기업, 인구감소지역 본점 기업 등)은 이 회사에 해당하지 않아 그림에서 제외했다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="세 사업과 인증 제품이 각각 어느 계약 길로 가는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <ol className="grid grid-cols-4 gap-1" aria-label="금액 구간">
                {BANDS.map((band, bandIndex) => (
                  <li
                    key={band}
                    className={`min-w-0 border px-1 py-2 text-center text-[11px] leading-4 ${
                      bandIndex === s.band
                        ? "border-primary bg-primary/15 font-bold text-foreground"
                        : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {band}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="border-l-2 border-primary pl-3">
                  <p className="text-xs font-bold text-foreground">사업</p>
                  <p className="mt-1 leading-6 tabular-nums text-foreground">{s.deal}</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-3">
                  <p className="text-xs font-bold text-foreground">누구에게 열리나</p>
                  <p className="mt-1 leading-6 text-muted-foreground">{s.who}</p>
                </div>
                <div className="border-l-2 border-primary/50 pl-3">
                  <p className="text-xs font-bold text-foreground">왜</p>
                  <p className="mt-1 leading-6 text-muted-foreground">{s.why}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-border p-2">
                    <p className="text-xs font-bold text-foreground">이 회사의 결과</p>
                    <p className="mt-1 text-xs leading-5 tabular-nums text-foreground">{s.result}</p>
                  </div>
                  <div className="border border-dashed border-[#b45309] p-2">
                    <p className="text-xs font-bold text-[#b45309]">놓치기 쉬운 것</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{s.caution}</p>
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
