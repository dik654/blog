import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { BUSBAR_CURRENT_SHORT } from "./viz/busbar.shorts";
import { RACK_HEAD_SHORT } from "./viz/rack.shorts";
import { VOLTAGE_HEAD_SHORT } from "./viz/volt.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../dc-rack-hvdc-power.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 4~5kW였던 랙이 120kW, 그다음은 1MW</h2>
        <ShortExplainer spec={RACK_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            Uptime Institute의 2026년 설문(응답 679곳)에서 시설의 랙이 가장 흔하게 쓰는 전력은 4~5kW였고 28%가 여기에 모였다. 30kW 넘는 랙이 있다는 곳은 24%였는데, 같은 시기 엔비디아의 DGX GB200 가이드는 NVL72 랙 하나를 약 120kW로 적는다.
          </p>
          <p className="leading-7">
            두 숫자를 한 줄에 놓으면 과장이 된다. 앞은 시설에서 가장 흔한 랙이고 뒤는 최신 제품 한 대의 값이기 때문이다. 그래도 방향은 뚜렷하다. 공급자들은 이미 그다음 단계를 말하는데, 엔비디아는 Kyber 랙이 2027년부터 1MW 이상 IT 랙을 지원한다고 하고 구글은 2030년 이전에 랙당 500kW를 넘는 수요가 온다고 말한다.
          </p>
          <p className="leading-7">
            랙이 이렇게 커지면 먼저 막히는 것은 전기를 랙 안으로 나르는 길이다. 건물 전체에 전기를 들이는 일은 <Link to="/cs/gpu/dc-power-intake-path">데이터센터 전기 인입 경로</Link>가, 청구서와 출렁임의 비용은 <Link to="/cs/gpu/dc-power-usage-billing">데이터센터 전기요금</Link>이 다뤘으니 여기서는 랙 한 대 안쪽과 바로 옆의 배전만 본다. 공급자의 말이 많은 주제라 누가 한 말인지를 계속 붙여 가겠다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">무엇의 값인가</th>
                <th className="py-2 pr-3">수치</th>
                <th className="py-2">누가 말했나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">시설에서 가장 흔한 랙</td>
                <td className="py-2 pr-3">4~5kW(28%)</td>
                <td className="py-2">Uptime 2026 설문, 응답 679곳</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">최신 랙 한 대(공랭이 아닌 수냉)</td>
                <td className="py-2 pr-3">NVL72 약 120kW</td>
                <td className="py-2">엔비디아 DGX GB200 사용자 가이드</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">다음 세대 랙 계획</td>
                <td className="py-2 pr-3">Kyber 1MW 이상, 2027년</td>
                <td className="py-2">엔비디아의 발표</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2030년 이전의 전망</td>
                <td className="py-2 pr-3">랙당 500kW 초과</td>
                <td className="py-2">구글의 발표</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ContentBoundary article="dc-rack-hvdc-power" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 전력인데 전압을 올리면 전류가 줄어드는 이유</h2>
        <ShortExplainer spec={VOLTAGE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전력은 전압에 전류를 곱한 값이다. 그러니 랙이 1MW를 쓰는데 모선(랙 안에서 전기를 위아래로 나르는 굵은 구리 막대, 버스바)의 전압이 낮으면 전류가 그만큼 커진다. 구리의 굵기도 발열도 이 전류에 달려 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            같은 1MW가 50V에서는 20,000A, 800V에서는 1,250A가 된다. 발열은 전류의 제곱에 비례하니 전류가 줄어드는 폭보다 훨씬 더 크게 줄어드는데, 랙 전력을 키우는 길이 결국 전압을 올리는 쪽으로 이어지는 까닭이 여기에 있다. 숫자를 직접 따라가 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 1MW를 50V로 보낼 때와 800V로 보낼 때의 모선</h2>
        <ShortExplainer spec={BUSBAR_CURRENT_SHORT} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            아래의 모선 저항 0.1mΩ은 설명용 가정이다. 실제 랙의 모선은 길이와 단면이 제각각이어서 저항을 한 값으로 못 박을 수 없으니, 같은 모선에 전류만 바꿔 흘렸을 때 어떻게 달라지는지 보는 용도로만 쓴다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 모선, 다른 전압"
          question="1MW를 50V, 400V, 800V로 보낼 때 전류는 얼마이고, 같은 모선(0.1mΩ, 가정)의 발열은 얼마일까?"
          scope="직류 단상 모선 한 줄의 단순 모델이다. 변환 손실, 접촉 저항, 온도에 따른 저항 변화는 따지지 않으며 저항은 가정이다."
          steps={[
            { label: "50V 전류", expression: "1,000,000 ÷ 50", result: "20,000A", reason: "전류 = 전력 ÷ 전압." },
            { label: "400V 전류", expression: "1,000,000 ÷ 400", result: "2,500A", reason: "구글과 마이크로소프트가 내세운 400V 계열의 값." },
            { label: "800V 전류", expression: "1,000,000 ÷ 800", result: "1,250A", reason: "엔비디아가 내세운 800V의 값이며 50V의 16분의 1이다." },
            { label: "50V 모선 발열", expression: "20,000² × 0.0001", result: "40,000W = 40kW", reason: "발열 = 전류² × 저항이다. 1MW의 4%가 모선에서 열이 된다." },
            { label: "800V 모선 발열", expression: "1,250² × 0.0001", result: "156W", reason: "같은 모선에 전류만 줄었을 때의 값이다." },
            { label: "발열 비", expression: "40,000 ÷ 156", result: "약 256배", reason: "전류가 16분의 1이니 발열은 16의 제곱인 256분의 1이다." },
          ]}
          conclusion="전압을 16배로 올리면 전류는 16분의 1, 같은 모선의 발열은 256분의 1이 된다. 그래서 랙 전력이 커질수록 낮은 전압의 모선은 구리와 열 양쪽에서 먼저 한계에 닿는다."
          caveats={[
            "모선 저항 0.1mΩ은 설명용 가정이며 실제 제품의 값이 아니다.",
            "실제 설계에서는 모선을 얼마나 굵게 만들지 고를 수 있으므로 발열을 그대로 두지 않는다. 제품은 구리의 양과 발열 사이에서 타협한 결과다.",
          ]}
        />
      </section>
    </>
  );
}
