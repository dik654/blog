import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIC_API_TERMS } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/**
 * 본문 대응: 6(api-terms). 2026-12-25에 세 약관 페이지의 HTML을 직접 내려받아 태그를 지운 본문에서 문장을 찾아 대조했다.
 * OpenAI Services Agreement(Updated December 1, 2025, Effective January 1, 2026) 3.3(e)·17절 정의,
 * Anthropic Commercial Terms of Service(페이지 표기 Effective Jun 17, 2025) B절·D.4(a),
 * Gemini API Additional Terms of Service(Effective March 23, 2026)의 Use Restrictions 절.
 * 합성 자료 글(synthetic-training-data-recipes)의 8절 표 문장과 글자 단위로 같음을 확인했다.
 */
export default function Terms() {
  return (
    <>
      <section id="api-terms" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 서비스형 API의 약관은 원문을 내려받아 대조했다</h2>
        <ShortExplainer spec={LIC_API_TERMS} />
        <div className={PROSE}>
          <p className="leading-7">
            서비스형 API의 출력은 모델 라이선스가 아니라 이용 약관이 기준이다. 합성 자료 글에 옮겨 둔 세 곳의 문장을 이번에는 요약 도구를 거치지 않고 페이지의 원문 HTML을 내려받아 본문을 직접 검색해 대조했다. 그 글이 인용한 구절은 세 곳 모두 원문에 그대로 들어 있었고, 그 글에서 열지 못했다던 조항 번호도 이번에 확인했다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">약관(페이지 표기)</th>
                <th className="py-2 pr-3">새로 확인한 자리</th>
                <th className="py-2">원문 문장</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">OpenAI Services Agreement (Updated December 1, 2025, Effective January 1, 2026)</td>
                <td className="py-2 pr-3">3.3(e)와 17절 정의. 이 약관은 기업·개발자 고객에게만 적용되고 소비자용은 따로</td>
                <td className="py-2">&quot;(e) except for a Permitted Exception, use Output to develop artificial intelligence models that compete with OpenAI’s products and services&quot; / Permitted Exception: &quot;(a) develop artificial intelligence models primarily intended to categorize, classify, or organize data (e.g., embeddings or classifiers), if these models are not distributed or made commercially available to third parties; and (b) fine tune or customize models provided as part of OpenAI’s fine-tuning or other Services set forth on the Pricing Page.&quot;</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic Commercial Terms of Service (페이지 표기 Effective Jun 17, 2025)</td>
                <td className="py-2 pr-3">D.4(a)와 B절(고객 콘텐츠)</td>
                <td className="py-2">&quot;D.4. Use Restrictions. Customer may not and must not attempt to (a) access the Services to build a competing product or service, including to train competing AI models or resell the Services except as expressly approved by Anthropic&quot; / B절: &quot;Anthropic agrees that Customer (a) retains all rights to its Inputs, and (b) owns its Outputs.&quot;</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Gemini API Additional Terms of Service (Effective March 23, 2026)</td>
                <td className="py-2 pr-3">Use Restrictions 절(조항 번호는 없고 제목만 있음)</td>
                <td className="py-2">&quot;You may not use the Services to develop models that compete with the Services (e.g., Gemini API or Google AI Studio). You also may not attempt to reverse engineer, extract or replicate any component of the Services, including the underlying data or models (e.g., parameter weights).&quot;</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            세 문장이 겨냥하는 대상은 여전히 다르다. OpenAI는 출력의 사용, Anthropic은 서비스에 접근하는 목적, Google은 서비스의 사용이며, 예외 규정은 OpenAI에서만 찾았다.
          </p>
          <p className="leading-7">
            Anthropic과 Google 페이지에서는 같은 문장 주변에서 예외를 정의한 문장을 찾지 못했는데, 없다는 확인이 아니라 내가 읽은 범위에서 찾지 못했다는 뜻이다. 다만 Anthropic은 "except as expressly approved by Anthropic"이라고 승인을 단서로 달아 두었다.
          </p>
          <p className="leading-7">
            OpenAI의 예외 (a)를 읽을 때 눈에 들어오는 것은 두 단서다. 목적이 데이터를 분류하거나 정리하는 모델(임베딩, 분류기)이어야 하고, 만든 모델을 제3자에게 배포하거나 상업적으로 제공하지 않아야 한다. 내 계획이 이 둘을 모두 채우는지가 판단의 전부인데, 채우는지를 가리는 일은 이 글이 아니라 약관과 전문가의 몫이다.
          </p>
          <p className="leading-7">
            "경쟁"이 무엇인지 풀이한 문장은 세 약관 모두에서 찾지 못했다. 내 도메인용 작은 모델이 경쟁에 해당하는지는 문장만으로 정해지지 않으니 이 글에서도 해석을 내리지 않는다.
          </p>
          <p className="leading-7">
            대신 기록하는 방법은 확실하다. 쓰기 전에 약관을 열어 판 표기와 조항 번호를 적고, 교사로 쓴 모델과 호출한 날짜를 장부에 남긴다. 약관은 개정되므로 같은 문장이 그대로인지 다시 볼 날짜까지 함께 정해 두는 편이 좋겠다.
          </p>
        </div>
      </section>
    </>
  );
}
