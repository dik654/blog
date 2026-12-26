import { SYN_OPENING_SHORT, SYN_ROUTES_SHORT, SYN_SEED_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SYNTHETIC_DOCQA_SHORT } from "./viz/docqa.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(routes) → 0(doc-to-qa) → 1(seed-expand). 숫자는 ../synthetic-training-data-recipes.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 질문을 5,000개 만들었는데 400가지뿐이었다</h2>
        <ShortExplainer spec={SYN_OPENING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            동네 도서관 안내 모델에 쓸 학습 자료가 모자라서 큰 모델에게 &quot;도서관 규칙에 대한 질문 100개를 만들어 줘&quot;를 50번 시켰다고 해 보자(설명하려고 지어낸 가정 사례다). 5,000개가 모였지만 가까이서 보면 &quot;연체하면 책을 빌릴 수 있나요&quot;의 말만 바꾼 질문이 수십 개씩 보인다.
          </p>
          <p className="leading-7">
            질문의 앞 두 낱말이 같은 것끼리 묶어 세어 보면 이 쏠림이 바로 드러난다. 아래는 그 확인 코드이며, 출력은 이 사례의 가정으로 만든 예시 출력이다.
          </p>
        </div>
        <pre className={PRE}>{`python3 - <<'PY'
import json, collections
qs = [json.loads(l)["question"] for l in open("candidates.jsonl", encoding="utf-8")]
head = collections.Counter(" ".join(q.split()[:2]) for q in qs)
top10 = sum(n for _, n in head.most_common(10))
print(len(qs), len(head), top10)
PY

(예시 출력) 5000 412 3100      # 후보 5,000개, 앞 두 낱말 묶음 412가지, 상위 10묶음이 3,100개(62%)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            앞 두 낱말은 거친 잣대라 말만 바꾼 질문은 놓치기도 하지만, 상위 몇 묶음이 자료의 절반을 넘는다면 이미 문제가 있다는 신호다. 이 사례에서는 근접 중복을 걷어 내면 서로 다른 질문이 400가지 안팎만 남는다고 가정한다.
          </p>
          <p className="leading-7">
            큰 모델은 시키는 대로 잘 만들어 주지만 아무 조건 없이 시키면 가장 흔한 쪽으로 몰린다. 그래서 합성은 만드는 일 자체보다 무엇을 어떻게 다르게 만들게 할지와 만든 것을 무엇으로 거를지가 일의 대부분이다. 그 두 부분을 도서관 사례의 같은 숫자로 차례로 따라가 보자.
          </p>
          <p className="leading-7">
            자료를 어디서 구하고 몇 건이면 되는지는 <Link to="/cs/ai/finetuning-data-sourcing">앞 글</Link>이 다뤘고, 합성 데이터의 생성·검증 원리(Self-Instruct, 검증기로 거르기, 데이터 순환)는 <Link to="/cs/ai/synthetic-data-and-data-flywheel">합성 데이터와 데이터 순환</Link> 글이 정본이라 여기서는 절차만 이어 간다.
          </p>
        </div>
        <ContentBoundary article="synthetic-training-data-recipes" />
      </section>

      <section id="routes" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 합성에는 세 갈래가 있고 거르는 법이 갈래마다 다르다</h2>
        <ShortExplainer spec={SYN_ROUTES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            합성은 무엇을 만드느냐에 따라 문서 조각을 주고 질문을 만드는 갈래, 이미 있는 질문에 답을 만드는 갈래, 사람이 쓴 시드를 예시로 새 과제를 불려 가는 갈래의 셋으로 나뉜다.
          </p>
          <p className="leading-7">
            갈래마다 믿을 수 있는 기준이 다르다. 질문을 만들 때는 &quot;이 조각으로 답할 수 있는가&quot;가 기준이라 검색으로 되짚어 볼 수 있고, 답을 만들 때는 &quot;근거가 조각 안에 있는가&quot;가 기준이라 문자열 대조가 된다. 새 과제를 불릴 때는 기준이 흐려 겹침 검사와 사람 표본에 많이 기댄다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">갈래</th>
                <th className="py-2 pr-3">넣는 것</th>
                <th className="py-2 pr-3">나오는 것</th>
                <th className="py-2">믿는 근거</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">질문 만들기</td>
                <td className="py-2 pr-3">문서 조각</td>
                <td className="py-2 pr-3">그 조각으로 답할 질문</td>
                <td className="py-2">되짚어 검색했을 때 원본이 나오는가</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">답 만들기</td>
                <td className="py-2 pr-3">질문 + 근거 조각</td>
                <td className="py-2 pr-3">인용을 단 답</td>
                <td className="py-2">인용한 문장이 조각에 있는가</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시드 불리기</td>
                <td className="py-2 pr-3">사람이 쓴 시드 몇 건</td>
                <td className="py-2 pr-3">새 질문과 답</td>
                <td className="py-2">기존 것과의 겹침, 사람 표본</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 사례는 앞 두 갈래를 이어서 쓴다. 조각에서 질문을 만들고 그 질문에 답을 만들어 한 줄의 문답으로 묶는 흐름이며, 시드 불리기는 4절에서 시드 60건을 예시로 쓰는 방식으로 합친다.
          </p>
        </div>
      </section>

      <section id="doc-to-qa" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 문서 조각에서 문답을 만드는 한 바퀴</h2>
        <ShortExplainer spec={SYNTHETIC_DOCQA_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            학습용으로 떼어 둔 문서 조각 1,800개에서 시작해, 질문을 만들고 되짚어 보고 답을 만들고 사람이 표본을 읽기까지의 한 바퀴를 위 그림으로 먼저 본다. 평가에 쓸 조각 200개는 그 전에 문서 단위로 따로 떼어 두었다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            만드는 쪽의 열쇠는 지시문에 다양성 축을 변수로 넣는 것이다. 질문 유형, 말투, 난이도를 호출마다 바꿔 끼우면 큰 모델이 같은 모양의 질문으로 몰리지 못한다. 도서관 사례는 유형 12가지, 말투 4가지(격식, 구어, 줄임말과 오타, 단답), 난이도 3가지를 잡아 144가지 조합을 만들었다.
          </p>
        </div>
        <pre className={PRE}>{`너는 도서관 규칙 안내 서비스의 질문 작성자다.
아래 [조문]만 읽고 답할 수 있는 질문을 3개 만든다.
- 유형: {유형}   - 말투: {말투}   - 난이도: {난이도}
- 조문의 문장을 그대로 베끼지 않는다.
출력은 JSON 배열 [{"question": "..."}] 만 쓴다.

[조문]
{조문 본문}

(중괄호 칸은 호출마다 144가지 조합에서 하나씩 채워 넣는 변수입니다. 지어낸 지시문의 예입니다)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            조각 1,800개를 144가지 조합에 돌리면 조합마다 약 12.5번 호출하는 셈이라 어느 조합도 비지 않는다. 이 조합 수는 설명하려고 정한 값이며, 내 자료에서는 유형 목록(앞 글 5절)에서 출발해 말투와 난이도 축을 필요한 만큼 붙이면 된다.
          </p>
          <p className="leading-7">
            한 조각만 보고 만든 질문은 그 조각의 문장을 베끼기 쉬워, 질문과 문서의 낱말이 겹치면 검색이 쉬워지고 평가가 부풀어 보인다. 그래서 지시문에서 베끼지 말라고 하고 겹침 비율로도 거른다.
          </p>
          <p className="leading-7">
            또 답이 조각 두세 개에 걸친 질문은 한 조각짜리 호출로는 나오지 않으므로 일부 호출에는 이웃한 조각 둘을 함께 보여 준다. 마지막으로 조문에 답이 없는 질문도 일부 만들어 &quot;이 조문에는 없습니다&quot;라고 답하는 문답을 학습에 섞는다. 이 사례는 조각의 10%에 대해 같은 주제지만 조문에 답이 없는 질문을 따로 호출해 만든다.
          </p>
        </div>
      </section>

      <section id="seed-expand" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 직접 쓴 시드 60건을 늘리는 법</h2>
        <ShortExplainer spec={SYN_SEED_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞 글에서 직접 쓴 시드 60건(12유형 × 5건)은 위의 흐름에서 두 군데 쓰인다. 질문 만들기 지시문에 같은 유형의 시드 서너 건을 예시로 붙이고, 사람 표본 검수 때는 기준으로 삼는다. 시드가 학습 자료의 주력이 되는 일은 없다.
          </p>
          <p className="leading-7">
            시드를 합성으로 불려 가는 대표 방식은 Self-Instruct다. 사람이 쓴 175개 과제에서 시작해 모델이 새 지시와 입출력을 만들고, 기존 풀과 겹침 점수(ROUGE-L)가 0.7 미만인 것만 풀에 더해 가면서 지시 5만 2,445개와 사례 8만 2,439개를 모았다(2026-12-25 원문 확인, 당시 모델 기준).
          </p>
          <p className="leading-7">
            그 논문은 눈여겨볼 숫자를 하나 더 남겼다. 전문가가 무작위 200건을 읽어 보니 지시가 타당한 것이 92%, 입력이 적절한 것이 79%, 출력이 맞는 것이 58%였고 세 가지가 모두 맞는 것은 54%에 그쳤다. 검수 없이 쓰면 절반 가까이가 잡음일 수 있다는 경고로 읽을 만하다.
          </p>
          <p className="leading-7">
            겹침 검사가 어떻게 돌아가는지 작은 예로 따라가 보자. ROUGE-L은 두 문장에서 낱말 순서가 같은 가장 긴 공통 부분을 찾아 겹침 정도를 점수로 만든 것이다. 시드 &quot;연체 중에 책을 빌릴 수 있나요&quot;와 후보 &quot;연체 중에도 책을 빌릴 수 있나요&quot;는 낱말이 여섯 개씩이고 공통 부분은 다섯 개(연체, 책을, 빌릴, 수, 있나요)다.
          </p>
        </div>
        <CalculationWalkthrough
          title="겹침 검사 손계산"
          question="후보 질문이 기존 질문과 너무 비슷해서 버려지는가?"
          scope="낱말은 공백으로 나눈 것이고, 점수는 정밀도와 재현율의 조화평균(F값)으로 계산했다. 0.7 기준은 Self-Instruct가 쓴 값이다."
          steps={[
            { label: "기존 질문 낱말", expression: "연체 / 중에 / 책을 / 빌릴 / 수 / 있나요", result: "6개", reason: "공백 기준으로 나눈 낱말이다." },
            { label: "후보 질문 낱말", expression: "연체 / 중에도 / 책을 / 빌릴 / 수 / 있나요", result: "6개", reason: "'중에'가 '중에도'로 바뀌어 낱말이 달라진다." },
            { label: "순서가 같은 가장 긴 공통 부분", expression: "연체, 책을, 빌릴, 수, 있나요", result: "5개", reason: "낱말 순서를 지키면서 겹치는 가장 긴 부분이다." },
            { label: "정밀도와 재현율", expression: "5 ÷ 6, 5 ÷ 6", result: "0.833, 0.833", reason: "후보 기준과 기존 기준의 겹침 비율이다." },
            { label: "점수(F값)", expression: "2 × 0.833 × 0.833 ÷ (0.833 + 0.833)", result: "0.833", reason: "0.7 이상이니 새 질문으로 인정하지 않고 버린다." },
          ]}
          conclusion="말만 살짝 바꾼 질문은 점수가 0.83이라 0.7 기준에서 버려진다. 다만 한국어는 조사가 낱말에 붙어 낱말 단위 겹침이 실제보다 낮게 나올 수 있어, 문자 단위 겹침이나 임베딩 유사도를 함께 쓰는 쪽이 낫다는 것이 여기서의 판단이다."
          caveats={["문자 단위나 임베딩으로 바꿨을 때의 문턱값은 내 표본을 눈으로 보고 정해야 하며, 이 글은 값을 제시하지 않는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            시드를 늘리는 데도 쓸모 있는 요령이 있다. 호출마다 같은 유형의 시드에서 세 건을 무작위로 뽑아 예시로 붙이는데, 유형당 시드가 5건이면 조합이 10가지(5개 중 3개)뿐이다. 사람이 합격시킨 합성 문답을 시드 풀에 넣어 유형당 10건으로 키우면 조합이 120가지가 된다. 예시가 다양할수록 만드는 질문의 말투도 덜 몰린다.
          </p>
          <p className="leading-7">
            다만 풀에 넣는 것은 사람이 합격시킨 합성만이어야 한다. 합성이 합성을 부르는 고리에 사람 검수가 빠지면 쏠림이 세대마다 쌓이는데, 그 과정은 7절에서 본다.
          </p>
        </div>
      </section>
    </>
  );
}
