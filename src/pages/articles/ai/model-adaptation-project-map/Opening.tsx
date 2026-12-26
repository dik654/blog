import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ADAPTATION_MAP_SHORT } from "./viz/map.shorts";
import { MAP_OPENING_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(shortfall). 숫자는 ../model-adaptation-project-map.tsx 머리 주석의 공유 숫자(모두 설명용 가정). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 랭크부터 고른 프로젝트가 3주 뒤 자료 형식에서 다시 시작했다</h2>
        <ShortExplainer spec={MAP_OPENING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            공개 모델을 우리 일에 맞춰 보겠다는 프로젝트가 있다고 해 보자(설명용으로 구성한 가상 사례다). 첫 주에는 LoRA의 랭크와 학습률을 비교하는 표를 만들었고 둘째 주에는 학습 장비를 맞췄는데, 셋째 주에 드디어 돌린 학습에서는 손실이 내려가는데도 모델이 여전히 엉뚱하게 답한다.
          </p>
          <p className="leading-7">
            원인을 뒤져 보니 학습 파일의 대화 형식이 모델이 기대하는 템플릿과 달랐고, 고치려면 자료를 처음부터 다시 만들어야 했다. 게다가 처음에 평가셋을 만들어 두지 않았으니 새 모델이 공개 모델보다 나아졌는지조차 말할 수 없었다. 랭크는 가장 쉽게 바꿀 수 있는 숫자일 뿐이고, 프로젝트의 성패는 그 앞에서 정해진 것들에 달려 있었던 셈이다.
          </p>
          <p className="leading-7">
            그 앞의 일들을 처음부터 끝까지 한 바퀴로 이어 보자. 무엇이 모자란지 재 보고 맞는 수단을 고른 뒤 그 수단이 요구하는 자료의 모양을 정하고, 학습해서 합격을 판정해 내보내기까지 훑되 세부는 뒤의 글에 맡긴다.
          </p>
        </div>
        <ContentBoundary article="model-adaptation-project-map" />
      </section>

      <section id="shortfall" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 틀린 답 46건을 이유별로 나누면</h2>
        <ShortExplainer spec={ADAPTATION_MAP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            따라갈 사례를 하나 정해 두자. 가상의 시립 도서관 이용 규정 조문 29개를 읽고 질문에 답하면서 근거 조문 번호를 붙이는 도우미다(규정과 질문은 직접 만든 가상 자료다). 평가셋은 질문과 정답과 근거 조문을 한 줄에 담은 100문항이며, 공개 모델에 프롬프트만 주고 풀게 했더니 54문항을 맞혔다고 가정하면 틀린 46건이 이 프로젝트가 풀 문제의 전부가 된다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림을 보면 "모델이 못 한다"는 말 하나에 병이 여럿 들어 있다. 모르는 사실, 틀린 형식, 모자란 풀이 능력은 처방이 서로 다르고, 네 번째인 비용은 정답과 상관없이 건당 가격과 지연이 안 맞는 경우라 틀린 답 목록에는 나타나지 않는다. 분류는 사람이 틀린 답을 한 건씩 읽어야 하는 일이며, 아래 계산은 같은 숫자로 분류를 마친 뒤의 기대를 따라간다. 수단마다 몇 건이 고쳐지는지는 가정일 뿐이고, 실제로는 수단을 쓰고 다시 재야 아는 값이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 틀린 답 46건을 나눠 순서를 정한다"
          question="결핍별 건수를 알면 무엇부터 해야 점수가 가장 많이 오를까요?"
          scope="설명용 가정이다. 평가셋 100문항, 프롬프트만 쓴 기준선 54문항 정답, 수단별로 고쳐지는 건수는 가정(검색 15건, LoRA 14건)이다."
          steps={[
            { label: "틀린 답", expression: "100 − 54", result: "46건", reason: "기준선에서 틀린 문항이 풀어야 할 전체 문제다." },
            { label: "이유별 분류", expression: "20 + 17 + 9", result: "46건", reason: "지식 20, 형식 17, 능력 9의 합이 틀린 답 수와 맞아야 분류에 빠진 것이 없다." },
            { label: "가장 큰 덩어리", expression: "20 ÷ 46", result: "약 43%", reason: "지식 결핍이 가장 크니 검색부터 붙여 본다." },
            { label: "검색을 붙인 뒤", expression: "54 + 15", result: "69문항", reason: "지식 20건 중 15건이 고쳐졌다고 가정하면 기준선이 69로 오른다." },
            { label: "LoRA를 더한 뒤", expression: "69 + 14", result: "83문항", reason: "형식 17건 중 14건이 고쳐졌다고 가정한 값이며, 능력 9건은 아직 남아 있다." },
          ]}
          conclusion="결핍을 나누면 어떤 수단을 어느 순서로 쓸지가 숫자로 정해진다. 나누지 않고 학습부터 하면 점수가 올라도 무엇 때문에 올랐는지 알 수 없다."
          caveats={["고쳐지는 건수 15와 14는 설명용 가정이며, 실제 프로젝트에서는 수단을 적용해 다시 재야 얻는 값이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            수단이 왜 그 결핍에만 듣는지는 다음 절에서 본다. 미리 읽어 두면 좋은 글은 학습이 어디서 어디까지 이어지는지를 다룬 <Link to="/cs/ai/llm-training-stages">LLM 학습 과정</Link>과, 현재 사실을 문서로 붙이는 길을 다룬 <Link to="/cs/ai/rag-pipeline">RAG 파이프라인</Link>이다.
          </p>
        </div>
      </section>
    </>
  );
}
