import ShortExplainer from "@/components/viz/ShortExplainer";
import { SYN_TERMS_SHORT, SYN_RECORD_SHORT, SYN_CHECK_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "OpenAI Services Agreement (Updated December 1, 2025, 발효 2026-01-01)", href: "https://openai.com/policies/services-agreement/", note: "3.3(e)의 경쟁 모델 개발 금지 문장, 17절 Permitted Exception. 요약 도구로 읽어 문장을 옮김" },
  { label: "Anthropic Commercial Terms of Service (D.4, 2025-06-17 발효)", href: "https://www.anthropic.com/legal/commercial-terms", note: "D.4(a) 경쟁 제품·모델 학습 금지 문장. 요약 도구가 문장을 둘로 나눠 돌려줌" },
  { label: "Gemini API Additional Terms (2026-03-23 발효, aistudio.google.com/docs/terms로 이동)", href: "https://aistudio.google.com/docs/terms", note: "경쟁 모델 개발 금지 문장. 요약 도구로 읽음" },
  { label: "Gemma 4 모델 카드", href: "https://gemma.ai/models/gemma-4/model-card/", note: "License: Apache 2.0 표기, 크기 목록. 별도의 금지 용도 페이지 링크가 있으나 열지 못함" },
  { label: "Self-Instruct (arXiv 2212.10560, ar5iv)", href: "https://arxiv.org/abs/2212.10560", note: "175개 시드, 52,445 지시·82,439 사례, ROUGE-L 0.7, 200건 검수 54%. 요약 도구로 읽음" },
  { label: "Promptagator (arXiv 2209.11755, ar5iv)", href: "https://arxiv.org/abs/2209.11755", note: "예시 2~8건, 문서당 질문 8개, 최대 100만 문서, 왕복 거르기 K=1, 평균 +2.5점. 요약 도구로 읽음" },
  { label: "Is Model Collapse Inevitable? (arXiv 2404.01413, ar5iv)", href: "https://arxiv.org/abs/2404.01413", note: "바꿔치기는 붕괴, 쌓기는 유한한 상한. 요약 도구로 읽음" },
  { label: "Unsloth Datasets Guide", href: "https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/datasets-guide", note: "합성 생성 전에 예시 10건 이상, 더 큰 모델 사용 권장. 요약 도구로 읽음" },
];

/** 본문 대응: 5(terms) → 6(record) → 7(sources-check) → review. 숫자는 ../synthetic-training-data-recipes.tsx 머리 주석의 공유 숫자. */
export default function Terms() {
  return (
    <>
      <section id="output-terms" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 큰 모델의 출력으로 학습해도 되나: 약관을 읽는 법</h2>
        <ShortExplainer spec={SYN_TERMS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            합성 자료를 만들려고 외부 서비스로 제공되는 큰 모델을 부르다 보면, 그 모델의 출력으로 내 모델을 학습해도 되는지가 마음에 걸린다. 여기서는 법률 조언이 아니라 약관 원문에서 확인할 자리를 짚을 뿐이고, 해석이 갈리는 부분은 담당 전문가와 해당 공급자에게 물어야 한다.
          </p>
          <p className="leading-7">
            아래 세 곳은 2026-12-25에 약관 페이지를 열어 문장을 옮긴 것이다. 처음에는 요약 도구를 거쳐 읽었지만 따옴표 안 문장은 뒤에 쓴 이용 조건 글에서 원문을 내려받아 글자 단위로 다시 대조했고 같았다. 약관은 바뀔 수 있으니 인용하기 전에 한 번 더 열어 보는 것이 좋다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">약관(기준일)</th>
                <th className="py-2 pr-3">조항</th>
                <th className="py-2 pr-3">옮긴 원문</th>
                <th className="py-2">금지의 대상</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">OpenAI Services Agreement(2025-12-01 갱신, 2026-01-01 발효)</td>
                <td className="py-2 pr-3">3.3(e), 예외는 17절</td>
                <td className="py-2 pr-3">&quot;use Output to develop artificial intelligence models that compete with OpenAI’s products and services&quot;</td>
                <td className="py-2">출력의 사용</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic Commercial Terms(2025-06-17 발효)</td>
                <td className="py-2 pr-3">D.4(a)</td>
                <td className="py-2 pr-3">&quot;access the Services to build a competing product or service,&quot; &quot;including to train competing AI models or resell the Services except as expressly approved by Anthropic&quot;</td>
                <td className="py-2">서비스에 접근하는 목적</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Gemini API 추가 약관(2026-03-23 발효)</td>
                <td className="py-2 pr-3">경쟁 모델 조항(조항 번호를 확인하지 못함)</td>
                <td className="py-2 pr-3">&quot;You may not use the Services to develop models that compete with the Services (e.g., Gemini API or Google AI Studio).&quot;</td>
                <td className="py-2">서비스의 사용</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            읽을 때는 질문 세 개를 세워 두면 편한데, 무엇이 금지의 대상인가(출력을 쓰는 일인지, 서비스에 접근하는 목적인지, 서비스를 쓰는 일인지), 예외가 있는가, 내가 만드는 모델이 남에게 제공되는가다. 세 곳의 문장이 같은 대상을 겨냥하지 않는다는 점부터 눈여겨볼 만하다.
          </p>
          <p className="leading-7">
            OpenAI 약관에는 예외도 붙어 있다. 17절은 자료를 분류하거나 정리하는 것이 주된 목적인 모델(&quot;primarily intended to categorize, classify, or organize data (e.g., embeddings or classifiers)&quot;)을 만드는 경우를 예외로 두되, 제3자에게 배포하거나 상업적으로 제공하지 않는다는 조건을 붙인다. 질문에 답하는 도서관 사례의 모델이 이 서술에 들어가는지는 따로 판단해야 한다.
          </p>
          <p className="leading-7">
            내가 읽은 부분에서는 &quot;경쟁&quot;이 무엇인지 풀이한 문장을 찾지 못했다. 내 도메인용 작은 모델이 경쟁에 해당하는지는 문장만으로 정해지지 않으므로 해석은 내리지 않는다. 이 약관들은 서비스를 계약으로 쓰는 고객에게 적용되는 문서이며, 개인용 이용 약관은 별개라 이번에는 읽지 않았다.
          </p>
          <p className="leading-7">
            그래서 교사 모델을 고를 때 쓸 수 있는 절차를 정해 둔다. 쓰기 전에 약관을 열어 기준일과 조항 번호를 적고, 교사 후보에 출력의 학습 이용을 허용하는 공개 가중치 모델(예를 들어 모델 카드에 Apache 2.0이라고 적힌 Gemma 4, 2026-12-25 확인)도 넣으며, 판단 근거를 데이터 카드에 한 줄로 남긴다. 모델 카드가 따로 링크한 금지 용도 문서는 열지 못했으니 그 문서도 확인해야 한다.
          </p>
          <p className="leading-7">
            공개 가중치 모델이어도 모델 카드에 적힌 라이선스 문구만 보고 끝내지 말고 파생 모델과 출력 이용에 관한 조항이 있는지 본문을 읽는다. 모델과 자료와 출력의 이용 조건을 읽는 방법은 <Link to="/cs/ai/model-and-data-licensing">이용 조건 글</Link>에서 따로 다룬다.
          </p>
        </div>
      </section>

      <section id="record" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 합성 문답 한 줄마다 남길 것</h2>
        <ShortExplainer spec={SYN_RECORD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            합성 자료는 나중에 문제가 생겼을 때 어떤 지시문과 어떤 교사 모델이 만들었는지 되짚을 수 있어야 한다. 학습 파일의 한 줄은 앞 글처럼 messages만 두고, 합성의 이력은 같은 id를 가진 장부 파일에 한 줄씩 남긴다. 아래는 가상 예다.
          </p>
        </div>
        <pre className={PRE}>{`{"id":"s-0412","source":"synthetic-doc","doc":"rules-5","synthetic":true,
 "generator":{"model":"교사 모델 이름과 판","terms_checked":"2026-12-25","license_note":"모델 카드 표기 Apache 2.0"},
 "prompt_version":"qgen-v3","axes":{"type":"연체","tone":"구어","level":"쉬움"},
 "filters":{"roundtrip_rank":1,"cite_ok":true},"review":"sampled-pass"}
(실제 파일에서는 이 전체가 한 줄입니다. 읽기 쉽게 줄을 나눴습니다)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 줄이 있으면 합성 비율을 세는 일(앞 절의 48%)과 특정 지시문 판이나 교사 모델이 만든 줄만 골라 빼는 일이 쉬워진다. 장부의 다른 칸과 삭제 요청에 대응하는 방법은 <Link to="/cs/ai/finetuning-data-sourcing#ledger">앞 글의 장부</Link>와 같다.
          </p>
        </div>
        <ProgressiveDetail
          title="실패 사례는 평가셋에 먼저 넣는다"
          preview="운영에서 오답이 나오면 그 사례를 학습 자료에 곧바로 넣지 않는다. 평가셋에 먼저 넣고 같은 유형의 새 사례를 만들어 학습에 넣는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              같은 사례를 평가와 학습 양쪽에 넣으면 누출이 되어 고쳐졌는지 알 수 없다. 오답 하나가 평가셋 한 줄과, 같은 유형의 합성 문답 여러 줄로 갈려 들어가는 모양이며, 순환의 원리는 <Link to="/cs/ai/synthetic-data-and-data-flywheel">데이터 순환 글</Link>이 설명한다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={SYN_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열어 확인했고 모두 요약 도구를 거쳐 읽었다. 1,800조각, 144가지 조합, 각 거름의 통과율, 150건 중 138건 합격은 설명하려고 만든 가정일 뿐 실제로 만들어 돌려 얻은 값이 아니다. 코드 조각 가운데 인용 대조는 가상의 조문 세 개로 실행해 결과를 확인했고 나머지 출력은 예시 출력이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            반대로 확인하지 못한 것도 있다. Gemini 약관은 조항 번호 없이 제목만 있어 번호를 적지 못했고, OpenAI의 개인용 이용 약관과 모델 카드가 링크한 금지 용도 문서, 공개 가중치 모델 라이선스의 본문도 열지 않았다. 약관은 개정될 수 있어 기준일을 2026-12-25로 못 박아 두었다. 법령 원문(개인정보, 저작권)은 이번에도 열지 못해 기준을 쓰지 않았고, 여기 적은 내용은 법률 조언이 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            조각 1,800개에서 질문을 조각당 3개씩 만들고 기계 거름의 통과율이 90%, 1/1.2, 70%, 80%라면 몇 개가 남을까? (답: 5,400 → 4,860 → 4,050 → 2,835 → 2,268, 5절)
          </p>
          <p className="leading-7">
            150건 표본에서 129건이 합격이면 합격률과 95% 구간은 얼마이고 목표 90%에 대해 무엇을 해야 할까? (답: 86%, 약 80.4~91.6%, 지시문을 고치고 새 표본 150건을 읽는다, 6절)
          </p>
          <p className="leading-7">
            유형당 시드가 5건에서 10건으로 늘면 예시 3건을 고르는 조합은 몇 가지에서 몇 가지가 될까? (답: 10가지에서 120가지, 4절)
          </p>
          <p className="leading-7">
            실제 2,260건에 합성 2,087건을 쌓으면 합성 비율은 얼마이고 평가는 어떤 평가셋으로 할까? (답: 2,087 ÷ 4,347 = 48.0%, 실제 평가셋 200건, 7절)
          </p>
          <p className="leading-7">
            세 약관의 경쟁 모델 금지 조항은 같은 대상을 겨냥할까? (답: 출력의 사용, 서비스에 접근하는 목적, 서비스의 사용으로 문장이 서로 다르다, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
