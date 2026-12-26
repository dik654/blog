import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DC_SITE_CALENDAR_SHORT, DC_SITE_CHECK_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const CHECKS: ReadonlyArray<{ item: string; ask: string; why: string }> = [
  { item: "전기", ask: "몇 MW를 언제 받을 수 있나, 서로 다른 변전소에서 두 회선을 끌 수 있나", why: "건물은 1~2년이어도 전기는 그 몇 배가 걸리고 땅을 정한 뒤에는 못 바꿈" },
  { item: "통신", ask: "서로 다른 방향의 도로에서 관로 둘 이상이 들어오나", why: "건물 밖 관로가 한 도랑이면 건물 안 이중화가 소용없음" },
  { item: "물", ask: "냉각에 쓸 물을 어디서 얼마나 받나", why: "열을 증발로 버리는 설계면 물이 입지 조건이 됨" },
  { item: "땅", ask: "지반, 홍수, 지진, 용도지역이 허용하나", why: "슬래브와 층고는 지은 뒤에 못 바꿈" },
  { item: "등급", ask: "목표 등급이 무엇이고 땅이 그 구성을 담을 만큼 넓나", why: "등급이 전기실·기계실 면적을 정함" },
];

/** 본문 대응: S(overview) → B(black-box). 숫자는 ../dc-site-tier-telecom-entry.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 땅 계약보다 9개월 먼저 시작하는 전기 요청</h2>
        <ShortExplainer spec={DC_SITE_CALENDAR_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            100MW 센터를 짓는다고 해 보자. <Link to="/cs/gpu/dc-grid-impact-assessment-korea#calendar">전력계통영향평가 글의 달력</Link>에서는 사용 예정일을 T라 할 때 한전에 공급을 요청해야 하는 시한이 T의 36개월 전이다. 착공은 인허가 3개월을 거쳐 T의 27개월 전이다(인허가·공사·시운전 기간은 그 글의 가정이다).
            </p>
            <p className="leading-7">
              전기 요청이 착공보다 9개월 앞서는데, 착공 전에 땅이 정해져 있어야 하니 땅은 그보다도 먼저 정해야 한다.
          </p>
          <p className="leading-7">
            그래서 센터 일은 건물 도면이 아니라 터를 고르는 데서 시작하고, 거기서 맨 먼저 물을 것은 그 땅에서 전기를 얼마나, 언제 받을 수 있느냐다. 땅값이 싸고 모양이 좋아도 전기가 늦으면 그 땅의 시간은 거의 다 전기가 쥐고 있는 셈이다.
          </p>
          <p className="leading-7">
            전기 다음으로 따질 것은 목표 등급과 통신이다. 등급에 따라 필요한 설비 대수가 얼마나 달라지는지 손으로 세 본 뒤, 통신이 건물 밖에서 어떻게 들어오는지, 그 선이 바다 건너까지 닿는 길의 끝이 어디인지로 이어 간다.
            </p>
            <p className="leading-7">
              센터를 빌리는 쪽이 이 질문을 어떻게 받아 적는지는 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">AI 랙을 넣을 센터를 고를 때 물을 것</Link>에 있고, 여기서는 짓는 쪽의 이유에 집중한다.
          </p>
        </div>
        <ContentBoundary article="dc-site-tier-telecom-entry" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 터를 볼 때 묻는 다섯 가지와 그 순서</h2>
        <ShortExplainer spec={DC_SITE_CHECK_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            입지 검토는 점수표가 아니라 거르는 순서에 가깝다. 뒤의 것이 아무리 좋아도 앞의 것이 안 되면 다음으로 넘어가지 않으므로, 다섯 가지 가운데 바뀔 수 없는 것일수록 앞에 둔다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">먼저 볼 것</th>
                <th className="py-2 pr-3">묻는 말</th>
                <th className="py-2">앞에 두는 이유</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {CHECKS.map((c) => (
                <tr key={c.item} className="border-b">
                  <td className="py-2 pr-3">{c.item}</td>
                  <td className="py-2 pr-3">{c.ask}</td>
                  <td className="py-2">{c.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            전기는 수전 전압과 2회선 원칙을 <Link to="/cs/gpu/dc-power-intake-path">전기 인입 경로</Link>에서, 10MW를 넘을 때의 심사를 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가 글</Link>에서 다뤘으니 다시 쓰지 않는다. 물은 <Link to="/cs/gpu/dc-water-use-cooling">데이터센터의 물 사용량</Link>에, 바닥과 층고는 <Link to="/cs/gpu/dc-floor-load-structure">바닥은 몇 톤을 받나</Link>에 있다.
          </p>
          <p className="leading-7">
            지반과 홍수와 지진은 일반 원리만 적는다. 범람원이나 단층에서 떨어져야 한다는 식의 입지 권고가 TIA-942 부속서에 있다고 알려져 있지만 표준 원문을 열지 못했고, 한국의 용도지역 규정도 확인하지 못했다.
            </p>
            <p className="leading-7">
              그러니 표의 땅 행은 구체 기준이 아니라, 사업자가 도면과 지반 조사서를 받아 확인할 질문으로 읽어야 한다.
          </p>
          <p className="leading-7">
            다섯 번째인 등급은 앞의 네 가지를 담는 그릇을 정한다. 같은 100MW라도 어느 등급으로 짓느냐에 따라 전기실과 기계실이 차지하는 면적이 달라진다. 등급이 설비 대수를 어떻게 바꾸는지는 다음 절에서 숫자로 센다.
          </p>
        </div>
      </section>
    </>
  );
}
