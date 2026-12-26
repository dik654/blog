import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { TIER_PATHS_SHORT } from "./viz/tier.shorts";
import { DC_SITE_TIER_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 0(small-case) → 1(tier-names). 숫자는 ../dc-site-tier-telecom-entry.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 같은 1,000kW를 받치는 UPS가 4대에서 10대가 되는 길</h2>
        <ShortExplainer spec={TIER_PATHS_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            목표 등급은 이중화 수준을 정하고, 이중화 수준은 곧 설비 대수를 정한다. 숫자를 하나 놓고 따라가면 등급이 올라갈 때 무엇이 늘어나는지 보인다. IT 부하 1,000kW를 모듈 하나 250kW짜리 UPS로 받치는 경우를 보자(둘 다 설명용 가정이다).
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 N, N+1, 2N은 Uptime의 설명 페이지에는 없고 업계에서 흔히 쓰는 말이다. N은 부하를 받치는 데 꼭 필요한 대수, N+1은 거기에 한 대를 더한 것, 2N은 같은 계통을 통째로 하나 더 둔 것을 가리킨다. 이 풀이도 Tier 표준 원문을 열어 확인한 것은 아니다.
          </p>
          <p className="leading-7">
            이제 대수만 세던 계산을 한 걸음 더 밀어 보자. 모듈 하나가 평소에 99% 켜져 있다고 두고 필요한 만큼 켜져 있을 확률을 구한다(가정이며, 모듈끼리 독립이고 버스·차단기·배선 같은 공통 부분은 세지 않는다).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 4대, 5대, 8대의 부하 공급 확률"
          question="모듈 가용도 99%(가정)일 때 N, N+1, 2N 구성은 부하를 계속 받칠 확률이 얼마일까?"
          scope="IT 1,000kW, 모듈 250kW, 모듈의 가용도 0.99, 모듈끼리 독립이다. 공통 경로(차단기, 버스, 배선)의 고장과 정비 시간은 세지 않는다."
          steps={[
            {
              label: "N: 4대 모두 필요",
              expression: "0.99⁴",
              result: "0.9606",
              reason: "한 대라도 서면 부하가 모자라니 네 대가 다 켜져 있어야 한다.",
            },
            {
              label: "N+1: 5대 중 4대 이상",
              expression: "0.99⁵ + 5 × 0.99⁴ × 0.01 = 0.9510 + 0.0480",
              result: "0.99902",
              reason: "5대가 다 켜져 있거나 정확히 한 대만 꺼진 경우를 더한다.",
            },
            {
              label: "2N: 두 경로 중 하나",
              expression: "1 − (1 − 0.9606)²",
              result: "0.99845",
              reason: "각 경로는 4대가 모두 필요해 0.9606이고, 두 경로가 동시에 서야만 부하가 끊긴다.",
            },
            {
              label: "설치 용량",
              expression: "5 ÷ 4, 8 ÷ 4, 10 ÷ 4",
              result: "125%, 200%, 250%",
              reason: "N+1은 5대, 2N은 8대, 2(N+1)은 10대를 설치하고, 대수는 곧 면적과 비용으로 이어진다.",
            },
          ]}
          conclusion="모듈만 세면 N+1(0.99902)이 2N(0.99845)보다 오히려 높지만, 2N은 한 경로 전체를 멈추고 정비해도 부하가 끊기지 않는 값으로 설비를 200% 설치한다. 2N이 사는 것은 모듈 확률이 아니라 공통 경로의 고장과 정비다."
          caveats={[
            "가용도 99%와 모듈 독립은 설명용 가정이고 실제 모듈 값은 구하지 않았다.",
            "2N에서 한 경로를 정비하는 동안 남은 경로는 100%라 모듈 하나가 고장 나면 750kW만 남는다. 이 틈을 메우려고 각 경로에 예비를 더한 구성이 2(N+1)이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            대수를 늘린다고 이득이 그만큼 따라 늘지는 않는다. 2N이 값을 하는 때는 모듈 하나가 고장 날 때가 아니라 한 경로 전체를 멈춰야 할 때(정비, 차단기나 버스의 고장)다. 같은 100MW 센터라도 등급을 올리면 전기실·기계실 면적과 설비 값이 크게 늘고, 땅의 넓이와 층수도 거기서 정해진다.
          </p>
        </div>
      </section>

      <section id="tier-names" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. Tier는 누가 어떤 말로 나누나: Uptime의 넷과 TIA-942의 넷</h2>
        <ShortExplainer spec={DC_SITE_TIER_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            등급을 가르는 틀은 두 개가 알려져 있다. Uptime Institute의 Tier I~IV와 TIA-942의 Rated 1~4인데, 둘 다 네 단계지만 이름을 붙이는 기관과 말이 다르다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">단계</th>
                <th className="py-2 pr-3">Uptime 설명 페이지의 말</th>
                <th className="py-2">TIA-942-C 해설 기사의 말</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">1</td><td className="py-2 pr-3">기본 용량. IT를 받칠 설비가 있고 사람 실수는 막지만 예기치 않은 고장은 못 막음</td><td className="py-2">Rated 1 기본</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2</td><td className="py-2 pr-3">전력·냉각에 예비 구성품을 더함. 예기치 않은 정지는 여전히 영향</td><td className="py-2">Rated 2 예비 구성품</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3</td><td className="py-2 pr-3">동시 유지보수 가능. 어떤 구성품이든 IT를 세우지 않고 정비·교체</td><td className="py-2">Rated 3 동시 이용 가능</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4</td><td className="py-2 pr-3">결함 허용. 물리적으로 격리된 독립 계통이라 한 사건이 둘을 못 건드리고 냉각이 끊기지 않아야 함</td><td className="py-2">Rated 4 결함 허용</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            읽을 때 걸리는 곳은 셋이다. Uptime의 페이지에는 가동률 숫자가 없으니 "Tier III는 99.98%" 같은 말은 여기서도 쓰지 않는다. Tier 인증을 줄 수 있는 곳이 Uptime뿐이라는 것도 기관 스스로의 주장이다.
            </p>
            <p className="leading-7">
              TIA-942-C는 해설 기사가 2024년 5월 발행이라고 전할 뿐 원문을 본 것이 아니다. 같은 기사에 따르면 TIA 쪽은 냉각을 공조가 아니라 열 제거로 고쳐 칩 직접 냉각과 액침까지 넣었다.
          </p>
          <p className="leading-7">
            단계 이름이 같아 보여도 두 틀을 같은 것으로 놓으면 안 된다. Rated 3의 이름이 Tier III의 동시 유지보수와 같은 뜻인지, 인증 절차가 어떻게 다른지는 표준 원문을 열지 못해 확인하지 못했다.
            </p>
            <p className="leading-7">
              그래서 소개서의 "Tier III급"이 인증인지 수준을 말한 표현인지는 <Link to="/cs/gpu/dc-colocation-due-diligence-ai#tier">AI 랙을 넣을 센터를 고를 때 물을 것</Link>의 질문으로 받아 확인하면 된다.
          </p>
          <p className="leading-7">
            짓는 쪽에서 보면 등급은 입지 선택까지 번진다. 앞 절의 2N이 설비 200%라면 UPS실뿐 아니라 냉각 계통과 배전 경로도 둘로 나뉘어 각각 물리적으로 떨어진 공간이 필요하고, 그 공간이 들어갈 땅과 층이 있어야 한다.
            </p>
            <p className="leading-7">
              등급이 면적을 정하고 면적이 땅을 정하니, 터를 고르는 일과 등급을 정하는 일이 한 번에 결정되는 까닭이다.
          </p>
        </div>
      </section>
    </>
  );
}
