import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import GateBarsViz from "./viz/GateBarsViz";
import PassIntervalViz from "./viz/PassIntervalViz";
import { SYNTHETIC_STACK_SHORT } from "./viz/stack.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 2(machine-filter) → 3(sample-review) → 4(stack). 숫자는 ../synthetic-training-data-recipes.tsx 머리 주석의 공유 숫자. */
export default function Filtering() {
  return (
    <>
      <section id="machine-filter" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 기계로 먼저 거르면 5,400개가 2,268개로 줄어든다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            사람이 읽기 전에 기계가 할 수 있는 검사를 먼저 돌립니다. 싼 검사부터 순서대로 놓아야 비싼 검사가 적은 건수만 맡습니다. 도서관 사례는 형식과 길이, 겹침, 왕복 검색, 인용 대조의 네 가지를 이 순서로 돌립니다.
          </p>
          <p className="leading-7">
            형식과 길이는 JSON으로 읽히는지, 질문이 너무 짧거나 길지 않은지, 한국어가 맞는지를 봅니다. 겹침은 질문끼리의 근접 중복과 질문이 조각 문장을 베낀 정도를 함께 봅니다. 왕복 검색은 만든 질문으로 검색을 돌려 원래 조각이 위쪽에 나오는지 보는 검사로, 모호하거나 엉뚱한 질문이 이 문턱에서 걸러집니다.
          </p>
          <p className="leading-7">
            검색 학습용 질문을 합성한 한 연구(과제당 예시 2~8건, 문서당 질문 8개, 문서 최대 100만 개)는 원본이 1위로 나온 질문만 남겼고, 그 거르기가 11개 검색 데이터셋 평균 점수(nDCG@10)를 약 2.5점 올렸으며 8개 데이터셋에서 나아졌다고 보고했습니다(2026-12-25 확인). 도서관 사례는 조각이 1,800개로 작아 상위 3위 안이면 통과시키는 것으로 정했는데, 이 문턱은 내 설계 판단이고 근거가 되는 값이 아닙니다.
          </p>
          <p className="leading-7">
            마지막은 답을 만든 뒤의 인용 대조인데, 답에 적은 근거 번호가 질문에 붙인 조각에 실제로 있는지를 문자열로 확인하는 가장 싼 검사라서 아래 몇 줄이면 됩니다. 가상의 조문과 답 세 개로 이 코드를 돌려 본 결과를 주석으로 붙였습니다.
          </p>
        </div>
        <pre className={PRE}>{`import re
def cited_ok(answer, chunk):
    ids = re.findall(r"\\[(제\\d+조)\\]", answer)        # 답에 적힌 [제N조] 표지
    return bool(ids) and all(f"[{i}]" in chunk for i in ids)

chunk = "[제5조] 대출 기간은 14일이며, 한 번 연장하면 7일이 늘어난다."
cited_ok("21일입니다. [제5조]", chunk)   # True
cited_ok("21일입니다. [제7조]", chunk)   # False: 조각에 없는 조문을 인용
cited_ok("21일입니다.", chunk)           # False: 인용이 없음`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 검사가 잡는 것은 형식뿐입니다. 번호는 맞게 달고 내용은 틀린 답은 통과하므로 의미가 맞는지는 다음 절의 사람 표본이 맡습니다. 아래 계산은 각 거름이 얼마나 줄이는지를 같은 숫자로 따라갑니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="기계 거르기 손계산 (가정)"
          question="후보 질문 5,400개에서 학습 후보 문답은 몇 개가 남나?"
          scope="통과율은 모두 설명용 가정입니다. 평가용 조각 200개는 문서 단위로 먼저 떼었고 학습용 조각 1,800개에서만 계산합니다."
          steps={[
            { label: "후보 질문", expression: "1,800조각 × 3개", result: "5,400개", reason: "조각마다 질문 세 개를 만들게 했습니다." },
            { label: "형식·길이 통과", expression: "5,400 × 0.90", result: "4,860개", reason: "JSON이 깨졌거나 길이가 이상한 것을 뺍니다." },
            { label: "겹침 제거", expression: "4,860 ÷ 1.2", result: "4,050개", reason: "근접 중복과 조각 베끼기를 걷어 내면 6분의 1이 줄어듭니다." },
            { label: "왕복 검색 통과", expression: "4,050 × 0.70", result: "2,835개", reason: "원본 조각이 상위 3위 안에 나오는 질문만 남깁니다." },
            { label: "답 생성 + 인용 대조", expression: "2,835 × 0.80", result: "2,268개", reason: "인용 번호가 조각에 없는 답을 뺍니다." },
            { label: "기계로 남은 비율", expression: "2,268 ÷ 5,400", result: "42.0%", reason: "후보의 절반 넘게(58%)가 사람 손에 닿기 전에 걸러집니다." },
          ]}
          conclusion="기계가 5,400개를 2,268개로 줄이면 사람은 그중 일부(150건)만 읽습니다. 이 2,268개가 6절에서 합격률을 곱할 대상입니다."
          caveats={["통과율 90%, 83%(1/1.2), 70%, 80%는 가정이라 내 자료에서는 거름마다 직접 세어 봐야 합니다. 거름의 순서를 바꿔도 최종 건수가 달라질 수 있습니다."]}
        />
        <GateBarsViz />
      </section>

      <section id="sample-review" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 사람은 전부가 아니라 150건을 읽고 합격률을 잰다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2,268개를 전부 읽으려는 것이 아니라 표본에서 합격률을 재고, 그 합격률이 목표보다 낮으면 지시문이나 거름을 고쳐 다시 만드는 쪽이 일의 중심입니다. 표본은 유형이 골고루 들어가게 무작위로 뽑고, 읽는 칸은 질문이 자연스러운가, 답이 조각만으로 맞는가, 인용이 맞는가, 모른다고 해야 할 곳에서 모른다고 했는가입니다.
          </p>
          <p className="leading-7">
            표본이 작으면 합격률도 흔들리니 구간까지 같이 봐야 합니다. 150건 중 138건이 합격이면 92%이고, 이 값의 95% 구간은 정규 근사로 약 ±4.3%p라서 87.7%에서 96.3% 사이입니다. 같은 150건에서 129건이 합격이었다면 86%에 ±5.6%p, 곧 80.4~91.6%라서 목표 90%를 넘는지 알 수 없습니다.
          </p>
          <p className="leading-7">
            그래서 첫 라운드가 129건(86%)이었다고 하면 지시문을 고치고, 고친 뒤에는 같은 150건이 아니라 새로 뽑은 150건을 읽습니다. 같은 표본에 맞춰 고친 지시문을 같은 표본으로 재면 합격률이 부풀기 때문입니다. 두 번째 라운드에서 138건(92%)이 나왔다고 합시다.
          </p>
        </div>
        <CalculationWalkthrough
          title="표본 합격률 손계산 (가정)"
          question="150건 표본의 합격률로 전체 2,268개 중 쓸 수 있는 건수를 어림하면?"
          scope="합격 건수는 설명용 가정입니다. 구간은 정규 근사(1.96 × √(p(1−p)/n))로 계산했습니다."
          steps={[
            { label: "첫 라운드 합격률", expression: "129 ÷ 150", result: "86%", reason: "목표 90%에 못 미칩니다." },
            { label: "첫 라운드 구간", expression: "1.96 × √(0.86 × 0.14 ÷ 150)", result: "±5.6%p → 80.4~91.6%", reason: "구간이 목표 90%를 걸치니 못 미친 것으로 보고 지시문을 고칩니다." },
            { label: "둘째 라운드 합격률", expression: "138 ÷ 150", result: "92%", reason: "새 표본 150건을 읽은 결과입니다." },
            { label: "둘째 라운드 구간", expression: "1.96 × √(0.92 × 0.08 ÷ 150)", result: "±4.3%p → 87.7~96.3%", reason: "점추정은 목표를 넘지만 구간의 아래쪽은 목표 아래입니다." },
            { label: "쓸 수 있는 건수 어림", expression: "2,268 × 0.92", result: "약 2,087개", reason: "구간으로는 1,989~2,184개입니다." },
            { label: "구간을 ±2.5%p로 좁히려면", expression: "1.96² × 0.92 × 0.08 ÷ 0.025²", result: "약 452건", reason: "표본을 3배쯤 키워야 합니다." },
          ]}
          conclusion="합성으로 쓸 수 있는 문답은 약 2,087개(1,989~2,184)로 어림합니다. 이 값은 6절의 표본 합격률을 전체에 적용한 추정이지 전수 검수의 결과가 아닙니다."
          caveats={["표본 합격률은 뽑지 않은 건이 표본과 같은 성질이라는 전제 위의 추정입니다. 유형별로 합격률을 따로 보면 약한 유형이 드러납니다."]}
        />
        <PassIntervalViz />
        <div className={PROSE}>
          <p className="leading-7">
            합격률이 목표에 못 미치는 원인은 대개 사람이 읽을 때 드러납니다. 질문 유형이 한쪽으로 몰렸는지, 답이 조각 밖 지식을 끌어왔는지, 모른다고 해야 할 질문에 억지로 답했는지를 분류해 두면 지시문의 어디를 고칠지 정해집니다. 라벨 일치도와 중복·누출 거르기는 <Link to="/cs/ai/training-data-quality-gates">자료 품질 글</Link>이 이어서 다룹니다.
          </p>
        </div>
      </section>

      <section id="stack" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 합성은 실제 자료를 대신하지 않고 위에 쌓는다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            합성 자료로 학습한 모델이 만든 합성 자료로 다시 학습하는 일을 되풀이하면 어떻게 되는지, 한 연구가 보고한 두 방식의 차이를 그림으로 봅니다.
          </p>
        </div>
        <ShortExplainer spec={SYNTHETIC_STACK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그 연구는 앞 세대 자료를 새 합성 자료로 바꿔치기하면 붕괴 쪽으로 가고, 실제 자료에 합성 자료를 계속 더해 쌓으면 선형 모형에서 시험 오차가 세대 수와 무관한 유한한 상한을 갖는다고 보였습니다(2026-12-25 확인). 언어 모델, 분자 생성, 이미지 모델 실험에서도 같은 경향이 나왔지만 이미지 모델 한 곳에서는 쌓는 쪽도 오차가 아주 느리게 늘었다고 합니다.
          </p>
          <p className="leading-7">
            이 결과는 같은 계열의 모델이 자기 출력으로 처음부터 다시 학습하는 설정에서 나온 것이라서, 큰 교사 모델의 답으로 작은 모델을 한 번 가르치는 경우에 그대로 옮길 수는 없습니다. 그래도 교사의 말버릇이나 지나친 조심 같은 쏠림이 옮겨 온다는 점은 같아서, 실제 자료를 버리지 않는 쪽이 안전한 기본값입니다.
          </p>
          <p className="leading-7">
            실무로 옮기면 세 가지 규칙이 나옵니다. 실제 자료는 버리지 않고 합성은 더하기만 하고, 평가는 실제 질문으로만 하고, 합성 비율을 바꿔 가며 실제 평가셋 점수를 비교합니다. 합성 평가셋으로 합성 학습 모델을 재면 같은 버릇을 서로 맞혀 점수가 높게 나오기 쉬워서 평가셋을 실제 자료로 고정하는 것입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="합성 비율 비교 설계 (가정)"
          question="실제 자료 2,260건과 합성 약 2,087건으로 세 가지 학습 자료를 만들면 건수와 합성 비율은?"
          scope="실제 2,260건은 앞 글의 사람 검수 2,200건과 시드 60건의 합입니다. 합성 2,087건은 6절의 어림값입니다."
          steps={[
            { label: "A. 실제만", expression: "2,200 + 60", result: "2,260건 (합성 0%)", reason: "기준선입니다." },
            { label: "B. 실제 위에 합성을 쌓기", expression: "2,260 + 2,087", result: "4,347건", reason: "실제 자료를 모두 남기고 합성을 더합니다." },
            { label: "B의 합성 비율", expression: "2,087 ÷ 4,347", result: "48.0%", reason: "레코드마다 합성 표지가 있어야 셀 수 있습니다." },
            { label: "C. 합성만(바꿔치기 비교용)", expression: "합성 2,087건", result: "2,087건 (합성 100%)", reason: "쏠림이 실제로 드러나는지 보려는 비교 팔입니다." },
            { label: "평가", expression: "세 학습 자료 모두", result: "같은 실제 평가셋 200건", reason: "합성 평가셋으로 재면 서로의 버릇을 맞혀 점수가 높게 나옵니다." },
          ]}
          conclusion="A, B, C를 같은 실제 평가셋으로 재서 B가 A보다 나은지, C가 A보다 나쁜지를 봅니다. B가 A보다 낫지 않다면 합성을 더할 이유가 없습니다."
          caveats={["이 비교는 설계입니다. 학습을 돌려 얻은 점수는 없고, 평가셋 200건의 흔들림은 앞 글 8절처럼 ±6~7%p에 이릅니다."]}
        />
      </section>
    </>
  );
}
