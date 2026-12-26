import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { COMMISSIONING_LEVELS_SHORT } from "./viz/levels.shorts";
import { COST_HEAD_SHORT } from "./viz/cost.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(levels) → 3(cost). 시운전 단계 정의는 한 업체의 설명이고 표준 원문이 아니다. 건설비는 보고서마다 범위가 다르다. */
export default function Mechanism() {
  return (
    <>
      <section id="levels" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 시운전 다섯 단계는 각각 무엇을 증명하나</h2>
        <ShortExplainer spec={COMMISSIONING_LEVELS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            시운전(커미셔닝)은 지은 설비가 설계대로 도는지 전기를 넣어 가며 단계적으로 확인하는 일이고, 업계에서는 1단계부터 5단계까지 나눠 부른다. 한 시운전·운영 서비스 업체의 설명을 기준으로 하면 공장 시험, 반입 검사, 사전 기능 점검, 성능 시험, 통합 시험 순서다.
          </p>
          <p className="leading-7">
            단계를 나누는 까닭은 문제를 일찍 찾을수록 싸기 때문이다. 공장에서 불량을 잡으면 교체가 쉽지만, 현장에 온 뒤 찾으면 몇 달이 날아가고 전기를 넣은 뒤 찾으면 다른 설비까지 다칠 수 있다. 그런데 시스템마다 따로 합격해도 서로 맞물렸을 때 어긋나는 일이 있어서 마지막에 전체를 같이 돌려 본다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            다만 단계의 이름과 경계는 자료마다 조금씩 다르다. 2단계를 현장 인수 검사라고 부르는 자료도 있고 설치 검사라고 부르는 자료도 있으며, 어떤 자료는 부하 시험을 3단계에서 시작한다. 여기서는 한 업체의 정의를 따랐는데, 그 업체가 시운전 서비스와 전력 장비를 파는 회사라는 점은 감안해야 한다. 단일 표준 원문은 이번에 확인하지 못했다.
          </p>
          <p className="leading-7">
            마지막인 통합 시험은 정전이나 냉각 고장을 일부러 만들어 이중화가 서류가 아니라 실제로 동작하는지 보는 자리다. 전기가 끊겼을 때 누가 몇 초씩 버티는지는 <Link to="/cs/gpu/dc-power-intake-path#trace">데이터센터 전기 인입 경로</Link>가 숫자로 따라갔으며, 이 시험은 그 약속이 현장에서 지켜지는지 확인하는 단계다.
          </p>
        </div>
      </section>

      <section id="cost" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. MW당 건설비는 숫자마다 센 범위가 다르다</h2>
        <ShortExplainer spec={COST_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            "데이터센터는 MW당 얼마"라는 숫자는 건물만 세는지, 설비를 넣는지, 임차인의 장비까지 세는지가 보고서마다 달라서 서로 나란히 놓으면 안 된다. 아래는 이번에 직접 열어 본 두 보고서가 밝힌 값과 그 범위다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출처</th>
                <th className="py-2 pr-3">수치</th>
                <th className="py-2">센 범위</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">건설 컨설팅 업체 지수(2025-11-05)</td>
                <td className="py-2 pr-3">W당 도쿄 15.2, 싱가포르 14.5, 취리히 14.2, 오사카 14.1, 실리콘밸리 13.3, 뉴저지 12.9, 런던 12.0, 프랑크푸르트 11.6달러</td>
                <td className="py-2">52개 시장의 건설비. 1달러/W는 100만 달러/MW. 서울 값은 읽은 부분에서 찾지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">부동산 서비스 업체 전망(2026-01-05)</td>
                <td className="py-2 pr-3">세계 평균 MW당 2020년 770만, 2025년 1,070만, 2026년 전망 1,130만 달러</td>
                <td className="py-2">건물 골조와 기본 설비(shell &amp; core)만. 임차인의 기술 설비는 별도로 AI용은 MW당 최대 2,500만 달러</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="leading-7">
            두 숫자를 같은 표에 올리면 "싱가포르는 1,450만 달러, 세계 평균은 1,130만 달러"로 읽히지만, 앞은 한 시설의 건설비이고 뒤는 건물과 기본 설비만 센 평균이라 비교할 수 없다. 단위 변환과 AI 프리미엄은 아래 장부에서 직접 계산해 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 건설비 숫자 읽기"
          question="W당 달러를 MW당으로 바꾸면 얼마이고, 미국의 AI 프리미엄 7~10%는 W당 얼마가 되며, 두 보고서의 값을 더해도 될까?"
          scope="단위 변환과 설명용 곱셈이다. 20MW는 가정이며, 뉴저지를 밑값으로 쓴 것은 계산 예시일 뿐 실제 AI 시설의 값이 아니다."
          steps={[
            { label: "단위 변환", expression: "1달러/W × 1,000,000W/MW", result: "100만 달러/MW", reason: "W당 1달러면 1MW(100만 W)에 100만 달러다." },
            { label: "싱가포르 14.5달러/W", expression: "14.5 × 1", result: "1,450만 달러/MW", reason: "지수가 W당으로 적은 건설비를 MW당으로 바꾼 값." },
            { label: "20MW 시설(가정)", expression: "20 × 14.5", result: "2억 9,000만 달러", reason: "한 도시의 지수에 용량을 곱한 설명용 값으로, 실제 사업비가 아니다." },
            { label: "AI 프리미엄 7%와 10%", expression: "12.9 × 1.07, 12.9 × 1.10", result: "13.80, 14.19달러/W", reason: "같은 IT 용량의 전통 시설보다 미국에서 7~10% 비싸다는 컨설팅 업체의 말을 뉴저지 값에 적용했다." },
            { label: "두 보고서 합치기", expression: "11.3 + 25", result: "36.3 백만 달러/MW", reason: "산술일 뿐이다. 한 건물의 값이 아니라 서로 다른 범위의 평균 전망과 상한을 더한 것이라 근거로 쓰지 않는다." },
          ]}
          conclusion="W당 1달러는 MW당 100만 달러다. 보고서의 숫자는 범위가 다르니 한 표에서 순위를 매기지 않는다."
          caveats={[
            "AI 프리미엄 7~10%는 미국 시설에 대한 한 컨설팅 업체의 서술이며, 뉴저지 값에 적용한 것은 계산을 설명하려는 것이다.",
            "한국의 MW당 건설비는 공개 자료로 확인하지 못했다.",
          ]}
        />
      </section>
    </>
  );
}
