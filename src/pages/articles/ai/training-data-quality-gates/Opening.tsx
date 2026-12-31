import ShortExplainer from "@/components/viz/ShortExplainer";
import { DQ_OPENING_SHORT, DQ_LABEL_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(labels). 숫자는 ../training-data-quality-gates.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 평가 94점, 운영 71점은 어디서 갈렸을까</h2>
        <ShortExplainer spec={DQ_OPENING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            문답 모델을 맞추다가 평가 점수 94가 나왔다고 해 보자(설명용으로 구성한 가정 사례다). 공개 행정 안내문 120개에서 문답 2,400쌍을 만들어 쌍마다 무작위로 나눠 학습과 평가에 썼는데, 처음 보는 안내문으로 운영해 보니 71밖에 나오지 않았다.
          </p>
          <p className="leading-7">
            모델이 나빠진 게 아니라 평가가 다른 질문에 답하고 있었다. 한 문서에서 나온 20쌍이 학습과 평가로 갈라지는 바람에 모델은 평가 문제를 푼 것이 아니라 이미 본 문서를 다시 읽은 것이다. 문서 단위로 나눠 다시 재 보니 점수는 71로 내려왔다(가정). 이 71이 운영에서 기대할 값에 가깝다.
          </p>
          <p className="leading-7">
            이런 일은 학습이 끝난 뒤에는 고칠 수 없으니 파일을 만들기 전에 막아야 한다. 볼 것은 라벨을 믿어도 되는지, 같은 글이 두 번 들어가지 않았는지, 평가가 학습을 미리 보지 않는지, 개인정보가 남지 않았는지, 분포가 운영과 비슷한지의 다섯 가지이며 차례로 점검한다.
          </p>
          <p className="leading-7">
            다섯 점검을 모두 지나면 문답이 2,400쌍에서 1,850쌍으로 줄고, 문서 단위로 나누면 학습에 쓸 수 있는 건 1,457쌍이다(가정). 얼마나 줄어드는지는 7절의 표에 모아 두었으니, 먼저 94가 71이 된 이유부터 하나씩 따라가 보자.
          </p>
          <p className="leading-7">
            자료를 어디서 얼마나 모을지는 <Link to="/cs/ai/finetuning-data-sourcing">자료 모으기 ①</Link>, 합성한 쌍을 거르는 법은 <Link to="/cs/ai/synthetic-training-data-recipes">자료 모으기 ②</Link>에서 다룬다. 중복·오염의 원리는 <Link to="/cs/ai/llm-dataset-engineering-and-cleaning#dedup-contamination">데이터 엔지니어링</Link>에, 그룹·시간 분할의 원리는 <Link to="/cs/ai/domain-data-governance#group-time-split">도메인 데이터 경계</Link>에 있으니 여기서는 손으로 따라가는 절차와 숫자만 다룬다.
          </p>
        </div>
        <ContentBoundary article="training-data-quality-gates" />
      </section>

      <section id="labels" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 두 사람이 같은 200건에 따로 라벨을 붙여 본다</h2>
        <ShortExplainer spec={DQ_LABEL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 자료의 라벨은 검수자가 쌍마다 붙이는 합격·불합격이다. 답이 근거 문단과 맞으면 합격이고 근거에 없는 내용이 섞이면 불합격이다. 이 판정이 사람마다 다르면 모델은 잡음을 정답으로 배우므로, 본 검수에 들어가기 전에 지침서 한 쪽부터 쓴다.
          </p>
          <p className="leading-7">
            지침서에는 범주마다 한 문장 정의, 경계 사례의 판정 규칙(둘 다 해당하면 어느 쪽인지), 좋은 예와 나쁜 예 몇 개, 판단할 수 없을 때 쓰는 판정 불가 칸, 지침의 판 번호를 넣는다. 그다음에는 두 사람이 서로의 결과를 보지 않고 같은 200건을 따로 붙인다. 일치한 건수만 세면 되지 않느냐 싶어도, 합격이 많은 자료는 아무렇게나 붙여도 꽤 일치하므로 우연을 빼 주는 카파가 필요하다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 단순 일치율 0.85는 카파로 얼마인가"
          question="두 검수자가 200건 중 170건에서 같은 판정을 했을 때, 우연히 일치했을 몫을 빼면 일치도는 얼마인가?"
          scope="설명용 가정이다. 첫째 검수자는 합격을 140건, 둘째 검수자는 120건 붙였다. 둘 다 합격 115건, 첫째만 합격 25건, 둘째만 합격 5건, 둘 다 불합격 55건이다. 식은 카파 = (실제 일치 − 우연 일치) ÷ (1 − 우연 일치)다."
          steps={[
            { label: "실제 일치율", expression: "170 ÷ 200", result: "0.85", reason: "같은 판정을 한 건수를 전체로 나눈 값이다." },
            { label: "둘 다 합격으로 우연히 겹칠 몫", expression: "0.7 × 0.6", result: "0.42", reason: "각자 합격을 붙이는 비율을 곱하면, 서로 보지 않고도 둘 다 합격을 붙일 확률이 된다." },
            { label: "둘 다 불합격으로 우연히 겹칠 몫", expression: "0.3 × 0.4", result: "0.12", reason: "불합격 쪽도 같은 식으로 구한다." },
            { label: "우연 일치", expression: "0.42 + 0.12", result: "0.54", reason: "아무 기준 없이 붙여도 이 정도는 저절로 같아진다." },
            { label: "카파", expression: "(0.85 − 0.54) ÷ (1 − 0.54)", result: "약 0.67", reason: "남은 0.46 가운데 실제로 맞춘 0.31의 비율이다." },
          ]}
          conclusion="단순 일치율 0.85가 카파로는 0.67이고, 합격이 한쪽으로 쏠릴수록 이 차이는 커진다."
          caveats={[
            "카파의 해석 구간(0.6~0.8이면 상당한 일치 등)은 관행이고 과제마다 다른데, 그 출처를 확인하지 못해 목표값을 따로 정했다.",
            "목표를 0.8로 둔다면(가정) 0.67로는 본 검수를 시작할 수 없으니, 200건 중 판정이 엇갈린 30건을 놓고 지침을 고친 뒤 새 200건으로 다시 잰다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            불일치가 특정 범주에서만 계속 나온다면 지침이 아니라 범주 설계가 틀린 것이므로 두 범주를 합치거나 나눈다. 모델이 먼저 붙인 초벌 라벨을 사람이 고치는 방식은 빠르지만 사람이 모델 답에 끌려가기 쉽다. 그래서 일치도를 재는 200건만은 초벌 라벨을 보여 주지 않는다.
          </p>
          <p className="leading-7">
            라벨이 믿을 만해졌다면 이제 이 쌍들을 어떻게 나눌지가 남았고, 94가 71로 떨어진 이유가 바로 거기에 있었다.
          </p>
        </div>
      </section>
    </>
  );
}
