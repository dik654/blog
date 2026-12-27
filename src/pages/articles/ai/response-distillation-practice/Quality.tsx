import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RD_AGREE_SHORT, RD_EVAL_SHORT, RD_WHY_SHORT } from "./viz/sections.shorts";
import EvalBarsViz from "./viz/EvalBarsViz";
import FunnelBarsViz from "./viz/FunnelBarsViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(disagree) → 2(rationale) → 3(human-eval). 숫자는 ../response-distillation-practice.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Quality() {
  return (
    <>
      <section id="disagree" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 교사에게 두 번 묻고, 답이 갈린 입력을 어려운 예로 읽는다</h2>
        <ShortExplainer spec={RD_AGREE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            교사의 답이 전부 맞지는 않는다. 그렇다고 5,700건을 전부 사람이 읽을 수도 없으니, 같은 입력을 두 번 불러 답이 같으면 학습 후보로, 갈리면 어려운 입력으로 보고 사람에게 넘긴다. 답이 매번 달라지려면 온도(무작위성)를 0보다 높게 두어야 한다. 온도 0에서는 두 번이 거의 같아져 갈림이라는 신호 자체가 사라진다.
          </p>
          <p className="leading-7">
            다만 교사 불일치를 난이도 신호로 쓰는 것은 이 글의 설계 판단이다. 열어 본 문서 중에 이 방식을 근거로 든 곳은 없었고, 두 번 모두 같은 오답을 내는 입력은 이 방법으로 잡히지 않는다. 비교는 아래처럼 세 항목의 튜플로 하는데, 전체 파일에서 JSON이 깨진 줄은 먼저 걸러 냈다고 가정한다.
          </p>
        </div>
        <pre className={PRE}>{`import json
def key(o): return (o["분야"], o["장소"], o["사건"])
runs = {1: {}, 2: {}}
for line in open("teacher_raw.jsonl", encoding="utf-8"):
    r = json.loads(line)
    runs[r["run"]][r["id"]] = key(r["out"])
agree = [i for i in runs[1] if runs[1][i] == runs[2].get(i)]
print(len(runs[1]), len(agree), len(runs[1]) - len(agree))

(예상 형태) 5700 4845 855      # 입력 5,700건, 두 번이 같은 것 4,845건, 갈린 것 855건`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이제 걸러지는 건수를 한 줄로 이어 보자. 두 번이 같은 것이 85%인 4,845건이고, 그중 형식 검사(JSON이 읽히고 분야가 정해진 목록 안에 있는지)를 통과하는 것이 98%라고 가정한다. 갈린 855건에서는 사람이 읽을 수 있는 만큼인 400건에 정답을 단다.
          </p>
        </div>
        <FunnelBarsViz />
        <CalculationWalkthrough
          title="걸러서 학습 파일이 되기까지 (가정)"
          question="학습 입력 5,700건은 학습 파일 몇 건이 될까?"
          scope="일치율 85%, 형식 통과율 98%, 사람이 읽는 건수 400건은 모두 설명용 가정이다. 소수는 버렸다."
          steps={[
            { label: "두 번이 같은 것", expression: "5,700 × 0.85", result: "4,845건", reason: "교사가 두 번 같게 답한 입력." },
            { label: "갈린 것", expression: "5,700 - 4,845", result: "855건", reason: "어려운 입력이라 읽을 대상이다." },
            { label: "형식 검사 통과", expression: "4,845 × 0.98", result: "4,748건", reason: "4,748.1에서 소수를 버렸다." },
            { label: "사람이 정답을 단 것", expression: "855 중 읽은 만큼", result: "400건", reason: "나머지 455건은 이번 학습에서 뺀다." },
            { label: "학습 파일", expression: "4,748 + 400", result: "5,148건", reason: "일치분과 사람이 단 정답을 합친다." },
          ]}
          conclusion="입력 5,700건 중 5,148건(90.3%)이 학습 파일이 된다. 어려운 입력 400건이 사람의 정답으로 들어간 것이 이 파일의 특징이다."
          caveats={["뺀 455건은 버리는 것이 아니라 다음 라운드의 후보다. 거를 때마다 어느 입력을 왜 뺐는지 장부에 남겨 둔다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            일치했다고 맞는 것은 아니다. 일치분 4,748건에서 150건을 무작위로 읽었더니 135건이 맞았다고 가정하면 정확도는 90.0%이고, 95% 구간의 반폭은 1.96 × √(0.9 × 0.1 ÷ 150) ≈ 4.8%p라서 85.2~94.8%다. 일치분의 약 10%인 475건 안팎은 교사가 일관되게 틀리는 입력이라는 뜻이며, 학생은 이 오답까지 그대로 배운다.
          </p>
          <p className="leading-7">
            표본에서 틀린 15건을 모아 보면 유형이 몇 가지로 모일 때가 많다. 장소가 기사에 두 곳 나오면 늘 첫 번째를 고르는 식이다. 그런 유형을 찾았다면 교사 프롬프트에 그 경우의 예시를 더하고 같은 유형의 입력만 다시 부르는 편이 사람이 전부 고치는 것보다 싸다. 표본 합격률과 구간을 재는 일반 절차는 <Link to="/cs/ai/synthetic-training-data-recipes#sample-review">합성 자료 글의 표본 검수</Link>와 같다.
          </p>
        </div>
      </section>

      <section id="rationale" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 정답만이 아니라 근거도 같이 쓰게 하면</h2>
        <ShortExplainer spec={RD_WHY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            교사에게 답과 함께 근거(그렇게 판단한 이유)도 쓰게 하고 학생에게 둘 다 가르치면 같은 자료로도 더 나아지는 경우가 있다. 2023년 논문의 초록은 교사가 낸 근거를 추가 감독으로 쓰는 다중 과제 방식이 정답만 쓰는 미세조정과 증류보다 적은 학습 자료로 나았다고 보고한다.
          </p>
          <p className="leading-7">
            구체적으로는 7억 7천만 매개변수 T5 모델이 한 벤치마크에서 가용 자료의 80%만으로 5,400억 매개변수 모델의 몇 개 예시 호출을 넘었다는 것이다(2026-12-25에 초록을 확인했다).
          </p>
          <p className="leading-7">
            조건도 같이 읽어야 한다. 교사와 비교 대상은 2023년의 모델이고, 확인한 것은 초록뿐이라 벤치마크 이름과 과제의 종류는 읽지 못했다. 우리 추출 과제에서 효과가 있을지는 직접 재야 안다. 또 아래 코드는 논문의 구성을 그대로 따른 것이 아니라, 같은 생각을 한 출력 안의 근거 칸으로 옮긴 단순한 변형이다.
          </p>
        </div>
        <pre className={PRE}>{`# completion 한 줄: 근거 칸을 하나 더 둔다(지어낸 예)
{"분야":"경제","장소":"부산","사건":"공장 가동 중단","근거":"부품 공장이 22일 설비 점검으로 가동을 멈췄다"}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            근거 칸에는 값싼 검사가 하나 붙는다. 교사가 쓴 근거 문장이 기사에 실제로 있는지 문자열로 대조하면 된다. 가상의 기사 한 단락과 근거 두 개로 아래 코드를 돌려 본 결과를 주석으로 붙였다.
          </p>
        </div>
        <pre className={PRE}>{`text = "부산 기장군의 한 부품 공장이 22일 설비 점검으로 가동을 멈췄다. 회사는 24일 재가동을 목표로 한다."
def ev_ok(out, text): return out["근거"] in text

ev_ok({"근거": "부품 공장이 22일 설비 점검으로 가동을 멈췄다"}, text)   # True
ev_ok({"근거": "공장에서 불이 나 가동을 멈췄다"}, text)                    # False: 기사에 없는 문장`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 검사가 잡는 것은 지어낸 근거뿐이라, 근거는 기사에 있는데 결론이 틀린 경우는 통과한다. 그래도 학생이 거짓 근거를 배우지 않게 막는 값싼 문이 된다. 비용 쪽에는 대가가 있다. 서빙할 때도 근거를 쓰게 하면 출력이 길어져 건당 값과 지연이 늘어나므로, 근거를 학습에만 쓰고 서빙 출력에서는 뺄지는 평가에서 두 방식을 같이 재고 정한다.
          </p>
        </div>
      </section>

      <section id="human-eval" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 채점은 사람이 단 정답으로: 교사 답으로 채점하면 생기는 착시</h2>
        <ShortExplainer spec={RD_EVAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            평가셋 300건의 정답은 사람이 처음부터 단다. 교사의 답을 먼저 보여 주고 고치게 하면 사람이 교사 답에 끌려가므로(이 부분은 설계 판단이다) 입력만 보여 주는 편이 낫다. 이 300건은 학습 입력에서 먼저 떼어 둔 것이어야 하며, 기준선과 구간과 짝 비교의 일반 절차는 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델 합격 글</Link>에 정리해 두었다.
          </p>
          <p className="leading-7">
            이 사례의 가정 값으로는 사람 정답 기준에서 손대지 않은 작은 모델이 183건(61%), 교사가 264건(88%), 학생이 252건(84%)을 맞혔다. 표본이 300건이라 구간이 넓어, 교사와 학생의 4%p 차이는 구간이 겹쳐 단정하지 못한다. 학생과 작은 모델 그대로의 23%p 차이는 구간이 겹치지 않으니 분명하다.
          </p>
        </div>
        <EvalBarsViz />
        <div className={PROSE}>
          <p className="leading-7">
            이제 위 막대의 마지막 줄을 설명할 차례다. 같은 300건을 교사 답을 정답 삼아 채점하면 학생이 교사와 같은 답을 낸 279건이 맞은 것이 된다. 한 학생에게서 어떻게 두 숫자가 나오는지를 교사가 틀린 36건에서 따라가 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="교사 답으로 채점하면 부푸는 만큼 (가정)"
          question="사람 정답 84%가 교사 답 기준 93%로 보이는 까닭은?"
          scope="300건 중 교사가 맞힌 것은 264건, 틀린 것은 36건이다. 교사가 틀린 36건에서 학생이 같은 오답을 낸 것을 30건, 다른 답으로 맞힌 것을 3건, 다른 답으로 또 틀린 것을 3건이라고 가정했다."
          steps={[
            { label: "교사가 틀린 건수", expression: "300 - 264", result: "36건", reason: "여기서 학생의 행동이 갈린다." },
            { label: "교사가 맞힌 건 중 학생도 맞힌 것", expression: "252 - 3", result: "249건", reason: "학생의 정답 252건에서 교사가 틀린 건 중 맞힌 3건을 뺀다." },
            { label: "교사와 같은 답을 낸 건수", expression: "249 + 30", result: "279건", reason: "교사의 정답을 따른 249건과 오답을 따른 30건." },
            { label: "교사 답 기준 점수", expression: "279 ÷ 300", result: "93%", reason: "교사의 오답을 따른 30건도 맞은 것으로 센다." },
            { label: "사람 정답 기준 점수", expression: "252 ÷ 300", result: "84%", reason: "교사를 따라 틀린 30건은 틀린 것이다." },
            { label: "부푼 크기", expression: "(30 - 3) ÷ 300", result: "9%p", reason: "따라 틀린 30건에서 학생이 교사와 달리 맞힌 3건을 뺀 값." },
          ]}
          conclusion="학생은 교사의 오답 36건 중 30건(83%)을 그대로 따라 했고, 교사 답으로 채점하면 이 30건이 정답으로 처리되어 점수가 9%p 부푼다. 교사가 틀린 곳에서 학생이 같이 틀리는지 보려면 사람 정답이 필요하다."
          caveats={["30건, 3건, 3건의 배분은 설명용 가정이다. 실제 값은 교사의 오답 건을 따로 꺼내 학생의 답과 맞춰 보면 얻는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            교사 답과의 일치율도 쓸모는 있지만, 학생이 교사를 얼마나 닮았는지를 보는 값일 뿐 맞는지를 보는 값은 아니다. 평가를 채점 모델에게 맡길 때도 같은 함정이 있어서 교사와 같은 모델이 심판이면 교사의 말버릇이 점수로 돌아오기 때문이다. 이 문제는 <Link to="/cs/ai/finetune-evaluation-and-acceptance#judge">합격 글의 채점 모델 절</Link>에서 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
