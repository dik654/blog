import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CLUSTER_WEAK_LINK_SHORT } from "./viz/cluster.shorts";
import { NORMALIZE_HEAD, BLOCKING_HEAD, FELLEGI_HEAD, THRESHOLD_HEAD, LLM_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 4(normalize) → 5(blocking) → 6(fellegi-sunter) → 7(cluster) → 8(threshold) → 9(llm). 숫자는 ../source-tables-to-objects-entity-resolution.tsx 머리 주석의 공유 숫자. */
export default function Matching() {
  return (
    <>
      <section id="normalize" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 정규화부터: 결정적 규칙으로 풀리는 만큼 먼저 푼다</h2>
        <ShortExplainer spec={NORMALIZE_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            확률 모형은 마지막에 꺼내는 도구다. 품번은 규칙 하나면 풀리는데, 접두어 <code>P-</code>를 붙이고 숫자 앞자리의 0을 없앤 뒤 다시 다섯 자리로 채우면 된다. 끝에 붙은 <code>-A</code>는 개정 표시라서 떼어 따로 둔다.
          </p>
        </div>
        <pre className={PRE}>{`import re
def norm_part(s):
    m = re.fullmatch(r"(?:P-?)?0*(\\d{1,5})(?:-([A-Z]))?", s.strip().upper())
    return (f"P-{int(m.group(1)):05d}", m.group(2)) if m else (None, None)

# 실행 확인(Python 3.12, 표준 라이브러리만):
# "P-00417" -> ("P-00417", None)   "417"     -> ("P-00417", None)
# "P-417"   -> ("P-00417", None)   "00310-A" -> ("P-00310", "A")`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            규칙이 실패하면 <code>(None, None)</code>을 돌려줘 다음 단계에서 걸리게 한다. 가장 나쁜 실패는 맞추지 못한 값을 비슷한 값으로 채워 넣는 것인데, 틀린 줄도 모른 채 객체가 되어 버리기 때문이다.
          </p>
          <p className="leading-7">
            규칙으로 풀 수 없는 것은 개정이다. <code>00310-A</code>와 <code>00310-B</code>가 같은 부품인지는 표 어디에도 없다. 현업이 호환되는 개정은 같은 품목으로 주문받는다고 답하면 부품은 하나이고 개정은 발주의 속성이 되며, 개정이 다르면 못 쓴다고 답하면 부품을 개정 단위로 나눠야 한다. 매핑하기 전에 현업에 물어야 할 항목이다.
          </p>
          <p className="leading-7">
            공급사 이름도 마찬가지다. &quot;(주)&quot;, &quot;주식회사&quot;, 공백을 지운 이름끼리 비교하면 세 행 중 둘은 마스터와 정확히 맞는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">엑셀의 이름</th>
                <th className="py-2 pr-3">정규화</th>
                <th className="py-2">정규화한 마스터 이름과 같은 행</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">청솔정밀(주)</td>
                <td className="py-2 pr-3">청솔정밀</td>
                <td className="py-2">V-203 하나</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">마루씰 주식회사</td>
                <td className="py-2 pr-3">마루씰</td>
                <td className="py-2">V-311 하나</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">(주)해오름부품</td>
                <td className="py-2 pr-3">해오름부품</td>
                <td className="py-2">V-402와 V-405 둘</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            마지막 줄이 이 글의 쟁점이다. 마스터에 (주)해오름부품(V-402)과 해오름부품(V-405)이 따로 있는데, 법인 표기를 지우면 두 이름이 같아져서 이름만으로는 어느 쪽인지 정할 수 없다(예제 허브의 마스터 4행으로 실행 확인).
          </p>
          <p className="leading-7">
            사업자 등록 번호처럼 결정적인 키가 양쪽에 다 있으면 정규화와 함께 그것부터 맞춘다. 대부분은 여기서 풀리고, 남은 것만 비용이 드는 비교 단계로 넘어간다.
          </p>
        </div>
      </section>

      <section id="blocking" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 차단: 모든 쌍을 비교할 수는 없다</h2>
        <ShortExplainer spec={BLOCKING_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            레코드가 n건이면 가능한 쌍은 n(n−1)/2개다. 백만 건이면 499,999,500,000쌍, 약 5천억이나 되고, Splink 문서도 같은 규모를 들며 모든 쌍을 비교하는 것은 현실적이지 않다고 설명한다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            그래서 차단(blocking) 규칙을 둔다. 두 레코드가 어떤 조건을 만족할 때만 비교 후보로 올리는 조인 조건인데, 정규화한 이름의 앞 두 글자가 같을 때만 비교하는 식이다. 조건이 느슨하면 진짜 짝을 더 잡는 대신 비교가 늘고, 엄격하면 비교는 줄지만 오타 난 짝을 놓친다.
          </p>
        </div>
        <CalculationWalkthrough
          title="차단 손계산 (가정)"
          question="공급사 레코드 1,000건에서 차단은 비교 횟수를 얼마나 줄일까?"
          scope="칸 크기는 설명용 가정이다. 실행 확인: 아래 값은 파이썬으로 같은 식을 계산해 맞춘 것이다."
          steps={[
            { label: "모든 쌍", expression: "1,000 × 999 ÷ 2", result: "499,500쌍", reason: "차단이 없을 때의 비교 횟수다." },
            { label: "고르게 열 칸(100건씩)", expression: "10 × (100 × 99 ÷ 2)", result: "49,500쌍", reason: "칸 안에서만 비교하므로 칸마다 4,950쌍이다." },
            { label: "줄어든 비율", expression: "1 − 49,500 ÷ 499,500", result: "약 90.1%", reason: "비교량이 줄어든 비율일 뿐 판정이 정확해진 비율은 아니다." },
            { label: "칸이 쏠린 경우(400·300·200·100건)", expression: "79,800 + 44,850 + 19,900 + 4,950", result: "149,500쌍", reason: "큰 칸 하나가 쌍 수를 지배해 줄어든 비율이 약 70.1%에 그친다." },
            { label: "두 규칙의 합집합", expression: "10칸×100건 규칙(49,500) + 20칸×50건 규칙(24,500)", result: "최대 74,000쌍", reason: "두 규칙이 겹치는 쌍은 한 번만 세므로 실제로는 이보다 같거나 적고, 최대 85% 줄어든다." },
          ]}
          conclusion="차단은 비교 횟수를 줄이는 대가로 진짜 짝을 놓칠 수 있고, 규칙이 쏠리면 줄어드는 폭이 눈에 띄게 작아진다."
          caveats={["칸이 고르게 나뉜다는 가정은 현실에서 거의 맞지 않는다. 흔한 이름 앞 두 글자가 큰 칸을 만드니 칸 크기 분포부터 센다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            Splink 문서는 느슨한 규칙 하나보다 엄격한 규칙 여러 개의 합집합을 권한다. 이름이 같은 쌍과 우편번호가 같은 쌍을 각각 후보로 만들면 이름에 오타가 나도 우편번호 규칙이 잡아 주기 때문이다. 문서 표현으로는, 엄격한 규칙을 길게 늘어놓는 편이 느슨한 규칙 몇 개보다 대체로 낫다.
          </p>
          <p className="leading-7">
            차단이 제대로 됐는지는 정답 쌍을 알아야 잴 수 있다. 사람이 라벨링한 진짜 짝 120쌍 중 차단 뒤에도 후보에 남은 것이 114쌍이면 쌍 완전성은 114 ÷ 120 = 95%인데, 놓친 6쌍은 뒤 단계가 아무리 좋아도 못 찾는다. 120과 114는 설명용 가정이다.
          </p>
        </div>
      </section>

      <section id="fellegi-sunter" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 확률 모형을 손으로: 무게를 더해 확률로</h2>
        <ShortExplainer spec={FELLEGI_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            후보 쌍이 남으면 같은 개체인지 점수를 매긴다. 펠레지-선터 모형은 필드마다 확률 두 개를 두는데, m은 진짜 같은 개체일 때 그 비교 결과가 나올 확률이고 u는 다른 개체인데도 우연히 그렇게 나올 확률이다. Splink 문서가 쓰는 정의 그대로다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            필드의 증거 무게는 log₂(m/u)다. 처음 믿음(사전 확률 λ)의 무게 log₂(λ/(1−λ))에 필드 무게를 모두 더한 M을 2^M ÷ (1 + 2^M)에 넣으면 확률이 나온다. 무게가 0이면 0.5, 2면 0.8, 4면 0.95, 7이면 약 0.99다.
          </p>
          <p className="leading-7">
            문서의 예는 사전 −6.67에 이름 4.74, 성 6.49, 생년월일 −1.97, 도시 −1.12, 이메일 8.00을 더한 것으로, 문서는 합을 9.48이라 적고 확률은 약 0.999라고 한다. 직접 더하면 9.47이라 개별 값의 반올림 차이로 보이며, 확률은 0.9986으로 같다(실행 확인).
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이제 예제의 엑셀 행에 대입해 보자. 필드는 두 개만 쓴다. 이름은 정규화한 뒤 정확히 같은지, 한쪽이 다른 쪽을 포함하는지, 아닌지의 세 단계로 나누고, 부품은 그 마스터 공급사에 P-00417 발주 이력이 있는지를 본다. 아래의 m과 u는 전부 가정이고, 차단을 통과한 후보 중 진짜 짝일 비율은 λ = 0.1로 잡는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">필드와 결과</th>
                <th className="py-2 pr-3">m</th>
                <th className="py-2 pr-3">u</th>
                <th className="py-2">무게 log₂(m/u)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">이름 정확히 같음</td><td className="py-2 pr-3">0.80</td><td className="py-2 pr-3">0.001</td><td className="py-2">+9.64</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">이름 한쪽이 포함</td><td className="py-2 pr-3">0.15</td><td className="py-2 pr-3">0.010</td><td className="py-2">+3.91</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">이름 다름</td><td className="py-2 pr-3">0.05</td><td className="py-2 pr-3">0.989</td><td className="py-2">−4.31</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">부품 발주 이력 있음</td><td className="py-2 pr-3">0.60</td><td className="py-2 pr-3">0.02</td><td className="py-2">+4.91</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">부품 발주 이력 없음</td><td className="py-2 pr-3">0.40</td><td className="py-2 pr-3">0.98</td><td className="py-2">−1.29</td></tr>
            </tbody>
          </table>
        </div>
        <CalculationWalkthrough
          title="같은 공급사일 확률 손계산 (가정)"
          question="엑셀의 세 이름이 각각 마스터의 어느 행과 같은 회사일 확률은 얼마일까?"
          scope="m·u·λ는 설명용 가정이다. 마스터의 (주)해오름부품(V-402)에는 P-00417 발주 이력이 있고 해오름부품(V-405)에는 없다고 놓는다. 실행 확인: 같은 식을 파이썬으로 계산."
          steps={[
            { label: "사전 무게", expression: "log₂(0.1 ÷ 0.9)", result: "−3.17", reason: "후보 열 쌍 중 하나가 진짜라는 처음 믿음이다." },
            { label: "청솔정밀 ↔ V-203", expression: "−3.17 + 9.64 + 4.91", result: "11.38 → 0.9996", reason: "이름이 정확히 같고 부품 발주 이력도 있어 거의 확실하다." },
            { label: "해오름부품 ↔ V-402", expression: "−3.17 + 9.64 + 4.91", result: "11.38 → 0.9996", reason: "같은 식이라 점수도 같다." },
            { label: "해오름부품 ↔ V-405", expression: "−3.17 + 9.64 − 1.29", result: "5.18 → 0.9732", reason: "이름은 같지만 부품 이력이 없어 확신은 약해져도 0.97로 여전히 높다." },
            { label: "마루씰 ↔ 청솔정밀(일부러 틀린 짝)", expression: "−3.17 − 4.31 − 1.29", result: "−8.77 → 0.0023", reason: "다른 회사끼리의 쌍은 자동으로 기각된다." },
          ]}
          conclusion="청솔정밀은 후보가 하나뿐이고 0.9996이라 자동으로 붙고 틀린 짝은 자동으로 버려진다. 해오름부품은 한 행에 후보 둘이 0.9996과 0.9732로 함께 높아 사람에게 간다."
          caveats={["이 모형은 짝 여부가 주어지면 필드들이 서로 독립이라고 가정한다(Splink 문서가 명시). 주소와 우편번호처럼 함께 움직이는 필드를 둘 다 넣으면 같은 증거를 두 번 세어 확률이 부풀 수 있다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            여기에 규칙 하나를 더 얹는다. 엑셀의 한 행은 정본 공급사 하나에만 속하므로, 점수가 문턱을 넘어도 같은 행에 높은 후보가 둘 이상이면 자동으로 붙이지 않는다. 해오름부품의 문제는 모형이 아니라 마스터에 있을 가능성이 크다. 같은 회사가 두 번 등록되었기 때문이다.
          </p>
        </div>
      </section>

      <section id="cluster" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 군집과 정본: 묶은 결과를 대응표에 남기기</h2>
        <ShortExplainer spec={CLUSTER_WEAK_LINK_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            쌍 판정은 개체로 묶어야 쓸모가 생긴다. A=B이고 B=C이면 A=C로 보는 추이 폐포를 쓰는데, 약한 연결 하나가 서로 다른 두 덩어리를 한꺼번에 합칠 수 있어 조심해야 한다. 강한 연결로 이어진 셋(A-B-C)과 넷(D-E-F-G)에 C와 D를 잇는 약한 쌍 하나가 들어오면 크기 3과 4였던 덩어리가 7로 합쳐지는 식이다(실행 확인: 유니온-파인드).
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 확률이 문턱 근처인 연결은 군집을 만들기 전에 사람이 보게 하고, 크기가 갑자기 커진 군집도 따로 걸러 본다. 큰 덩어리는 대개 잘못 합친 것이라는 경험칙인데, 근거 문헌을 열어 본 것은 아니고 일반 관행이다.
          </p>
          <p className="leading-7">
            군집이 정해지면 속성마다 어느 원천을 믿을지 정한다. 승인 여부와 리드타임은 구매팀 엑셀을, 사업자 번호와 정식 이름은 구매 시스템 마스터를 우선하는 식이다. 이 우선순위를 파이프라인 안에 명시해 둬야 값이 부딪힐 때 누가 이기는지 사람이 읽고 따질 수 있다.
          </p>
          <p className="leading-7">
            가장 중요한 것은 원래 행과 판정 결과를 버리지 않는 일이다. 합친 결과를 갈라야 하는 날이 언젠가 오는데, 그때 어느 원천의 어느 키가 어느 정본에 붙었는지가 한 장의 표에 있어야 한다. 이것이 출처별 키 대응표이며, 키 설계는 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link>에서 다룬다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">원천</th>
                <th className="py-2 pr-3">원천의 키</th>
                <th className="py-2 pr-3">정본 supplierId</th>
                <th className="py-2 pr-3">결정</th>
                <th className="py-2">근거와 날짜</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">구매 시스템</td><td className="py-2 pr-3">V-203</td><td className="py-2 pr-3">S-203</td><td className="py-2 pr-3">규칙</td><td className="py-2">이름 정확 일치, 2027-01-05</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">엑셀</td><td className="py-2 pr-3">청솔정밀(주)</td><td className="py-2 pr-3">S-203</td><td className="py-2 pr-3">규칙</td><td className="py-2">정규화 뒤 일치, 2027-01-05</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">구매 시스템</td><td className="py-2 pr-3">V-402</td><td className="py-2 pr-3">S-402</td><td className="py-2 pr-3">사람</td><td className="py-2">사업자 번호 대조(가정), 2027-01-06</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">구매 시스템</td><td className="py-2 pr-3">V-405</td><td className="py-2 pr-3">S-402</td><td className="py-2 pr-3">사람</td><td className="py-2">중복 등록으로 판정, 2027-01-06</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">엑셀</td><td className="py-2 pr-3">(주)해오름부품</td><td className="py-2 pr-3">S-402</td><td className="py-2 pr-3">사람</td><td className="py-2">위와 같음</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            해오름부품 세 줄의 결정 날짜와 사업자 번호 대조는 이 글이 더한 가정이다. 예제 허브가 V-405를 중복 등록으로 본 것을 이어받아, 구매 담당자가 사업자 번호를 대조해 같은 법인임을 확인했다고 놓았고 결정한 사람과 날짜가 줄마다 남는다. 파이프라인을 다시 돌려도 이 줄이 먼저 읽히니 결과가 흔들리지 않는다.
          </p>
        </div>
      </section>

      <section id="threshold" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 문턱은 비용으로 정한다: 잘못 합칠 때와 못 합칠 때</h2>
        <ShortExplainer spec={THRESHOLD_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            확률이 얼마 이상이면 자동으로 붙일지는 모형이 알려 주지 않는다. 공급사 둘을 하나로 합치면 대금이 엉뚱한 곳으로 갈 수 있지만, 못 합치면 구매 집계가 둘로 쪼개져 보일 뿐이어서 두 실수의 비용이 다르다.
          </p>
          <p className="leading-7">
            합쳤을 때 틀릴 비용을 C₁, 합치지 않았을 때 틀릴 비용을 C₂라 하자. 확률 p에서 합치는 쪽의 기대 손실 (1−p)C₁이 합치지 않는 쪽의 pC₂보다 작을 때 합치면 되고, 정리하면 p가 C₁ ÷ (C₁ + C₂)를 넘을 때다.
          </p>
        </div>
        <CalculationWalkthrough
          title="문턱값 손계산 (가정)"
          question="잘못 합친 비용이 못 합친 비용의 몇 배일 때, 자동으로 붙이는 확률은 얼마부터일까?"
          scope="비용 비율은 설명용 가정이며, 실제 비율은 업무와 결제 구조를 보고 정한다."
          steps={[
            { label: "비용이 같다", expression: "1 ÷ (1 + 1)", result: "0.5", reason: "어느 쪽이 틀려도 손해가 같다면 반반에서 가른다." },
            { label: "잘못 합침이 10배", expression: "10 ÷ (10 + 1)", result: "약 0.909", reason: "대금이 엉뚱한 곳으로 갈 위험이 있으면 문턱이 올라간다." },
            { label: "잘못 합침이 100배", expression: "100 ÷ (100 + 1)", result: "약 0.990", reason: "이 글은 이 값을 자동 병합 문턱으로 쓴다." },
          ]}
          conclusion="문턱 0.99 이상은 자동으로 붙이고 0.10 이하는 자동으로 버리며 그 사이는 사람이 본다. 해오름부품의 0.9732는 그 사이에 들고, 0.9996인 후보도 같은 행의 다른 후보가 높아 자동으로 붙이지 않는다."
          caveats={["아래쪽 문턱 0.10은 사람이 볼 건수를 얼마나 감당할 수 있느냐로 정한 가정이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            문턱이 맞는지는 정답 쌍으로 재야 한다. 사람이 표본을 라벨링한 뒤 붙인 쌍 중 진짜의 비율(정밀도)과 진짜 쌍 중 붙인 비율(재현율)을 구한다. 붙인 100쌍 중 90쌍이 진짜이고 진짜 쌍이 120쌍이면 정밀도 90 ÷ 100 = 0.90, 재현율 90 ÷ 120 = 0.75다(가정, 실행 확인).
          </p>
          <p className="leading-7">
            문턱을 올리면 정밀도와 재현율 가운데 하나는 오르고 하나는 내려가니, 한 숫자로 합쳐 보지 말고 비용 쪽에서 해석한다. 거짓 병합이 비싼 공급사라면 재현율 0.75를 감수하고 남은 쌍을 사람이 처리하는 편이 보통 안전하다.
          </p>
        </div>
      </section>

      <section id="llm" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. LLM은 애매한 구간에만</h2>
        <ShortExplainer spec={LLM_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            쌍 판정에 언어 모델을 써 보자는 말은 자연스럽게 나온다. 제재·공개 정보 대상 개체를 짝짓는 공개 벤치마크 OpenSanctions Pairs는 전문가가 라벨링한 쌍 755,540개를 담고 있으며, 고정한 3,000쌍 평가에서 규칙 기반 대조기가 F1 85.8%, 최상위 모델이 98.1%였다고 보고한다(arXiv 초록, 2026-02-24 제출, 2026-12-14 개정판 확인).
          </p>
          <p className="leading-7">
            같은 초록에는 작은 공개 모델이 최상위 모델보다 약 20점 뒤지고, 문자 체계가 서로 다른 쌍에서는 59.4까지 떨어지는 반면 최상위 모델은 96.5 근처를 지킨다고 적혀 있다. 저자들은 최상위 모델만 더 올릴 것이 아니라 배포 가능한 비용과 문자 체계를 가로지르는 짝짓기가 과제라고 결론짓는다.
          </p>
          <p className="leading-7">
            이 결과를 업무 표에 그대로 옮길 수는 없다. 제재 명단의 이름과 사업자 번호가 있는 공급사 마스터는 데이터의 성격부터 다르기 때문이다. 다만 쓰는 자리는 짐작해 볼 수 있다. 결정적 키와 규칙으로 풀리는 대부분에는 쓰지 않고, 차단과 점수를 거치고도 남은 애매한 구간의 판정에 쓰며, 그 결과도 누가 판정했는지 대응표에 남긴다.
          </p>
          <p className="leading-7">
            한글·영문·한자가 섞여 적힌 회사 이름은 바로 이 문자 체계 문제에 해당하므로, 쓰기 전에 내 데이터의 라벨링 표본으로 따로 재야 한다. 단순한 규칙과 제로샷 모델의 점수가 거의 같았다는 다른 연구의 검색 요약도 있었지만 원문을 열지 못해 쓰지 않았다.
          </p>
        </div>
      </section>
    </>
  );
}
