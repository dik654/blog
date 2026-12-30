import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMBINE_HEAD_SHORT, HANDCALC_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: hand-calc(4절) → combine(5절). 숫자는 ../llm-efficiency-map.tsx 머리 주석(전부 (가정)). */
export default function Calc() {
  return (
    <>
      <section id="hand-calc" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 같은 점수를 내는 두 구성을 손으로 비교하기</h2>
        <ShortExplainer spec={HANDCALC_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            세 숫자가 한 줄에서 만나는 모습을 보려고 설명용 값을 두 구성에 준다. 구성 A는 활성 파라미터가 총량과 같은 700억짜리 밀집 모델이고 16비트(2바이트)로 올리며, 생각 없이 답 1,000토큰을 쓴다. 구성 B는 총 1,200억에 활성 120억인 전문가 혼합 모델이고 4비트(0.5바이트)로 올리며, 생각 3,000토큰과 답 1,000토큰을 쓰는 구성이다. 둘이 같은 점수를 낸다고 가정한다.
          </p>
          <p className="leading-7">
            디코딩은 토큰마다 활성 가중치를 메모리에서 읽는 일이 지배한다고 보고(배치 1, 어텐션 KV 읽기와 배율 메타데이터는 무시), 과제 하나를 푸는 동안 읽는 가중치의 양으로 비용을 대신한다. 정확한 시간이 아니라 순서와 배율을 가르려는 계산이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 총량, 활성량, 과제당 토큰이 곱해지는 한 줄"
          question="같은 점수를 내는 구성 A와 B에서 메모리, 토큰당 읽는 양, 과제당 읽는 양은 각각 몇 배 차이인가?"
          scope="(가정) A는 700억 밀집·16비트·출력 1,000토큰. B는 총 1,200억·활성 120억·4비트·출력 4,000토큰(생각 3,000 + 답 1,000). GB는 10억 바이트이고, 배치 1에서 가중치 읽기만 센다. 실제 모델의 값이 아니다."
          steps={[
            { label: "올려 둘 메모리(총량)", expression: "A: 70 × 2, B: 120 × 0.5", result: "A 140GB, B 60GB", reason: "메모리는 총 파라미터에 바이트 수를 곱한 값이라 활성량과 무관하다. B가 파라미터는 더 많은데도 4비트라서 작다." },
            { label: "토큰당 읽는 가중치(활성량)", expression: "A: 70 × 2, B: 12 × 0.5", result: "A 140GB, B 6GB", reason: "B는 토큰마다 전문가 일부만 읽는다. 활성 비율과 비트 수가 한꺼번에 곱해진 값이다." },
            { label: "과제당 읽는 양", expression: "A: 140 × 1,000, B: 6 × 4,000", result: "A 140,000GB, B 24,000GB", reason: "토큰 수가 4배 늘었어도 토큰당 읽는 양이 23배 이상 작아서 과제 하나로는 B가 앞선다." },
            { label: "배율", expression: "140,000 ÷ 24,000", result: "약 5.8배", reason: "토큰당 읽는 양은 A가 B의 약 23.3배다. B가 생각과 답을 합해 A의 4배를 출력하므로 과제당 비율은 약 5.8배다." },
            { label: "B의 손익분기 출력 길이", expression: "140,000 ÷ 6", result: "약 23,333토큰", reason: "B가 이만큼 쓰면 읽는 양이 A와 같아지므로, 생각이 22,000토큰 안팎을 넘으면 이 이득이 사라진다." },
            { label: "점수가 같지 않다면", expression: "A 성공률 0.9, B 성공률 0.7: 140,000 ÷ 0.9 대 24,000 ÷ 0.7", result: "155,556 대 34,286, 약 4.5배", reason: "푸는 데 실패한 시도도 읽는 양을 치르므로 성공 하나당으로 다시 나눈다." },
          ]}
          conclusion="이 값들에서는 B가 메모리도 작고 과제당 읽는 양도 약 4.5~5.8배 적지만, 그 이득은 B가 생각을 몇 토큰 쓰느냐에 직접 묶여 있다. 구조와 비트 수를 바꿔 얻은 23배를 생각 길이 한 항이 도로 가져갈 수 있다."
          caveats={[
            "배치가 커지면 A는 한 번 읽은 가중치를 여러 요청이 나눠 쓰지만 B는 요청마다 다른 전문가가 켜져 읽는 양이 늘어난다. 큰 배치에서는 이득이 줄어든다.",
            "맥락이 길면 KV 읽기가 가중치 읽기를 넘을 수 있어서 이 계산은 짧은 맥락에서만 맞는다.",
            "4비트가 점수를 얼마나 깎는지는 모델과 형식에 달려 있고, 여기서는 같은 점수로 가정했다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 장부의 끝에서 읽을 것은 숫자 자체보다 항의 위치다. 메모리를 정하는 항, 토큰당 읽는 양을 정하는 항, 토큰 수를 정하는 항이 서로 다른 수단에 달려 있으니, 한 항을 개선한 발표가 나오면 나머지 두 항이 어떻게 됐는지를 곧바로 물을 수 있다.
          </p>
        </div>
      </section>

      <section id="combine" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 곱해지는 조합과 상쇄되는 조합</h2>
        <ShortExplainer spec={COMBINE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞의 계산에서 이미 두 가지 겹침이 보였다. 활성 비율을 줄이는 구조와 비트 수를 줄이는 압축은 둘 다 토큰당 읽는 양에 곱해지는 항이라서 서로 방해하지 않고 쌓인다. 반대로 단가나 활성량을 줄여 얻은 이득은 과제당 토큰 수가 같은 비율로 늘면 그대로 상쇄된다.
          </p>
          <p className="leading-7">
            과제당 비용 글의 가정에서는 단가가 12.5배 싼 모델이 생각을 12배 길게 쓰자 과제당 값이 큰 모델의 55퍼센트, 곧 약 1.8배 싼 데로 줄었다. 같은 원리가 더 큰 규모에서도 반복되어, 목록 가격이 낮은 모델이 실제 총비용은 더 높은 경우가 한 연구의 모델 쌍 32퍼센트에서 나왔다고 보고되었다. 6절에서 조건과 함께 다시 본다.
          </p>
          <p className="leading-7">
            수단을 고르는 순서는 줄이고 싶은 숫자가 정한다. 메모리가 모자라면 총량을 줄이는 압축과 더 작은 모델을, 토큰당 속도가 문제면 활성량과 읽는 칸을 줄이는 구조를, 청구서가 문제면 먼저 과제당 토큰을 본다. 요청 시점의 손잡이는 <Link to="/cs/ai/thinking-tokens-and-effort">생각 토큰과 노력 단계</Link>에서, 과제당 값으로 환산하는 법은 <Link to="/cs/ai/cost-per-solved-task">과제 하나의 값</Link>에서 이어진다.
          </p>
        </div>
      </section>
    </>
  );
}
