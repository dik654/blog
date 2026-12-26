import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CodeBlock from "./viz/CodeBlock";
import { FINETUNE_ACCEPTANCE_SHORT } from "./viz/ladder.shorts";
import { EVAL_CRITERIA_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ACCEPT = `# acceptance.txt  학습을 시작하기 전에 적고 저장소에 올린다 (형식은 이 글이 정한 것, 어떤 도구의 설정도 아님)
평가셋      exam_v1.jsonl  200문항, 사람이 씀, 학습에 안 씀, sha256 <해시>
지표        정답 일치율 (답과 근거 조문 번호가 모두 맞아야 정답)
기준선      ③ 검색 + 예시 3개   (측정 전에는 비워 둠 → 측정 뒤 기입)
합격 조건   맞춘 모델이 ③보다 6점 이상 높고, 짝 비교 양측 p < 0.05
회귀 묶음   예전에 고친 실패 40건 중 38건 이상 정답, 범주별 하락 5점 이내
망각 묶음   내 과제가 아닌 지시 100건에서 짝 비교로 유의한 하락 없음, 하락 5점 이내
판정 방법   위 항목을 모두 통과해야 합격. 기준은 결과를 본 뒤 고치지 않는다`;

/** 본문 대응: overview(1절) → criteria(2절). 숫자는 ../finetune-evaluation-and-acceptance.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 3점 올랐다는데 평가셋이 100건이었다</h2>
        <ShortExplainer spec={FINETUNE_ACCEPTANCE_SHORT} />
        <div className={PROSE}>
<p className="text-lg leading-8">
LoRA로 맞춘 모델을 평가셋 100건에 돌렸더니 정답률이 77%에서 80%로 올랐다고 해 보자(설명용 가정이다). 보고서에 3점 개선이라고 적고 싶어지지만, 정답률 0.8에서 100건의 95% 신뢰구간 반폭은 약 ±7.8점이라 3점은 그 안에 묻히고 평가셋을 다시 뽑으면 부호가 뒤집힐 수도 있다. 탓할 곳은 모델이 아니라 평가를 설계한 순서였던 셈이다.
</p>
<p className="leading-7">
그래서 학습이 끝난 모델을 합격시키는 순서를 처음부터 따라간다. 합격 기준을 학습 전에 적고, 기준선과 같은 평가셋에서 나란히 재고, 회귀와 망각을 따로 점검한 다음, 평가 자료가 학습으로 새지 않게 막는 차례다. 학습을 돌리는 방법은 <Link to="/cs/ai/finetuning-run-guide">학습 실행 글</Link>에서 먼저 다뤘고 평가 설계의 일반론은 <Link to="/cs/ai/evaluation-datasets-and-pipelines">평가 자료와 파이프라인 글</Link>과 <Link to="/cs/ai/paired-experiment-design">짝 비교 실험 글</Link>에 있으니, 여기서는 맞춘 모델 한 건에 대입하는 계산과 문서만 보인다.
</p>
<p className="leading-7">
값은 모두 설명용 가정이거나 손으로 따라가는 계산이고, 이 글을 쓰면서 모델을 돌려 얻은 값은 없다.
</p>
          </div>
        <div className={PROSE}>
<p className="leading-7">
여기서 볼 것은 순서다. 기준이 먼저 있고, 평가셋은 잠기고, 기준선은 학습보다 먼저 재야 한다. 결과를 본 뒤에 기준을 고르면 어떤 결과도 합격으로 설명할 수 있으니, 이 순서가 합격이라는 말의 값을 지켜 준다.
</p>
          </div>
        <ContentBoundary article="finetune-evaluation-and-acceptance" />
      </section>

      <section id="criteria" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 합격 기준은 학습 전에 문서 한 장으로</h2>
        <ShortExplainer spec={EVAL_CRITERIA_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
적을 것은 일곱 줄이다. 어떤 평가셋으로 무엇을 재고, 기준선이 무엇이며, 얼마나 높아야 합격이고, 회귀와 망각은 어디까지 허용하는지를 적는다. 형식은 자유라서 아래는 이 글이 정한 한 장의 예다.
</p>
          </div>
        <CodeBlock caption="합격 기준 한 장 (이 글이 정한 형식, 값은 가정. 기준선 칸은 측정 뒤에 채운다)">{ACCEPT}</CodeBlock>
        <div className={PROSE}>
<p className="leading-7">
이 문서에서 제일 중요한 줄은 &quot;측정 전에는 비워 둠&quot;이다. 기준선 점수는 학습 전에 재야 하고, 합격 조건의 6점도 기준선 점수를 본 뒤가 아니라 평가셋 건수와 오차를 보고 정해야 한다. 200문항이라면 4절의 오차와 맞춰 볼 때 짝 비교로 잡힐 수 있는 크기가 6점 안팎이다.
</p>
<p className="leading-7">
회귀 40건과 망각 100건이라는 규모에도 한계가 있어서, 망각 묶음에 &quot;3점 이내&quot;를 쓰면 100건으로는 판정할 수 없다. 그래서 위 문서는 &quot;유의한 하락이 없음&quot;과 &quot;하락 5점 이내&quot;를 같이 적었는데, 통과란 하락이 없다는 증명이 아니라 이 크기로 잡히는 하락이 없다는 뜻이다.
</p>
<p className="leading-7">
이 문서는 학습 설정 파일과 같은 커밋으로 올려 두어야 나중에 기준이 바뀌었는지가 기록으로 남는다. 다음으로 채울 곳은 기준선 줄이다.
</p>
          </div>
      </section>
    </>
  );
}
