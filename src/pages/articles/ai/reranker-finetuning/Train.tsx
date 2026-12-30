import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BCE_SHORT } from "./viz/bce.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const TRAIN_CODE = `import torch
from sentence_transformers.cross_encoder import (
    CrossEncoder, CrossEncoderTrainer, CrossEncoderTrainingArguments)
from sentence_transformers.cross_encoder.losses import BinaryCrossEntropyLoss

model = CrossEncoder("FacebookAI/xlm-roberta-base", num_labels=1)   # 리랭커는 점수 하나: num_labels=1
loss = BinaryCrossEntropyLoss(model=model, pos_weight=torch.tensor(5))  # 음성 5 : 정답 1을 맞추는 가중

args = CrossEncoderTrainingArguments(
    output_dir="models/ko-reranker", num_train_epochs=2,
    per_device_train_batch_size=64, learning_rate=2e-5, warmup_steps=0.1, bf16=True,
    eval_strategy="steps", eval_steps=0.1, save_strategy="steps", save_steps=0.1,
    load_best_model_at_end=True, metric_for_best_model="eval_miracl-ko-dev_ndcg@10")

trainer = CrossEncoderTrainer(model=model, args=args, train_dataset=train_rows,
                              loss=loss, evaluator=reranking_evaluator)   # 평가기는 5절에서 만든다
trainer.train()
model.save_pretrained("models/ko-reranker/final")`;

/** 본문 대응: loss. 숫자는 ../reranker-finetuning.tsx 머리 주석(로짓 1.0·−2·−1·0.5·0·−3). */
export default function Train() {
  return (
    <section id="loss" data-teach-level="4" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4. 쌍마다 맞다 아니다를 가르칠까, 줄을 세울까</h2>
      <ShortExplainer spec={BCE_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          출발점은 쌍마다 이진 분류를 하는 BinaryCrossEntropyLoss(BCE)로 잡는다. 모델이 쌍 하나에 내는 점수(로짓)를 시그모이드에 넣어 정답이면 1, 오답이면 0에 가깝게 만드는 손실이다. 문서는 이 손실이 학습 순위 손실(LambdaLoss, ListNetLoss)이나 배치 안 음성 손실보다 단순한데도 이기기 어려운 선택이고 자료 만들기도 쉽다고 적는다(손실 개요·학습 팁, 2026-12-25 확인).
        </p>
        <p className="leading-7">
          한 질의에 정답 하나와 음성 다섯이 들어 있으면 음성의 몫이 압도적으로 커서, 모델이 전부 "아니다"로 답해도 손실이 낮아진다. 그래서 정답 쪽 손실에 음성 수만큼의 가중(pos_weight)을 곱한다. 문서의 학습 예도 이 값을 양성 한 쌍당 음성 쌍의 수로 잡는다. 여기서는 5÷1=5다.
        </p>
      </div>

      <CalculationWalkthrough
        title="손으로 따라가는 가중 BCE"
        question="정답 로짓이 1.0이고 음성 로짓 다섯이 −2, −1, 0.5, 0, −3이면 손실은 어디서 나올까?"
        scope="로짓은 설명용 가정이다. 가중치를 곱하기 전 정답의 손실은 −ln σ(z), 음성의 손실은 −ln(1 − σ(z))다. 이를 로짓으로 미분하면 σ(z) − 라벨이다. 정답 쌍의 손실과 기울기에만 5를 곱한다."
        steps={[
          { label: "정답", expression: "5 × (−ln σ(1.0))", result: "5 × 0.31326… ≈ 1.566", reason: "정답이 음성 다섯과 균형을 이루도록 가중을 곱했다." },
          { label: "음성 다섯", expression: "0.127 + 0.313 + 0.974 + 0.693 + 0.049", result: "합 2.156", reason: "로짓이 −2, −1, 0.5, 0, −3인 순서다." },
          { label: "전체", expression: "1.566 + 2.156", result: "3.722", reason: "이 질의 한 묶음의 손실이다." },
          { label: "어려운 음성의 몫", expression: "0.974 ÷ 3.722", result: "약 26%", reason: "로짓 0.5인 음성 하나가 전체 손실의 4분의 1이다." },
          { label: "기울기 비", expression: "σ(0.5) ÷ σ(−3) = 0.622 ÷ 0.047", result: "약 13배", reason: "점수가 높은 음성이 쉬운 음성보다 13배 큰 힘으로 끌려 내려간다." },
        ]}
        conclusion="다섯 오답 중 점수가 가장 높은 오답이 손실과 기울기도 가장 크다. 그럴듯한 음성 예를 캐는 일(3절)이 곧 학습 효율인 까닭이다."
      />
      <div className={PROSE}>
        <p className="leading-7">
          같은 계산에서 하나 더 읽을 것이 있다. 정답 로짓 1.0이 가장 센 오답 0.5보다 이미 높아 순서는 맞는데도 두 쪽 모두 손실이 남는다. BCE가 순서가 아니라 쌍 하나하나의 점수를 0과 1 쪽으로 보내려는 손실이기 때문이며, 서비스가 상위 몇 개의 순서만 쓴다면 순서에 직접 벌을 주는 손실을 같은 자료로 비교해 볼 만하다.
        </p>
        <p className="leading-7">
          같은 mine_hard_negatives에서 출력 형식만 labeled-list로 바꾸면 LambdaLoss 자료가 되고, n-tuple로 바꾸면 라벨 없이 MultipleNegativesRankingLoss로 간다. 손실 하나만 바꿔 같은 평가기로 재면 어느 쪽이 이 자료에 맞는지 알 수 있고, 손실 사이의 차이가 평가 잡음 안쪽이면 자료를 만들기 쉬운 BCE에 머문다.
        </p>
        <p className="leading-7">
          학습 스크립트는 공식 문서의 예를 이 과제로 바꾼 것이다(학습률 2e-5, 예열 0.1, 평가 지표로 최종 모델 고르기가 문서 예의 값이고 미실행). 기반으로 든 다국어 인코더 FacebookAI/xlm-roberta-base(MIT, 2026-12-25 허깅페이스 모델 정보 확인)는 추천이 아니며, 고르는 기준은 <Link to="/cs/ai/base-model-selection">기반 모델 고르기</Link>가 다룬다.
        </p>
      </div>
      <CodePanel title="리랭커 학습 (sentence-transformers 6.x 문서 예를 바꿔 씀, 예상 형태 · 미실행)" code={TRAIN_CODE} lang="python" />
      <div className={PROSE}>
        <p className="leading-7">
          문서의 학습 팁 하나는 꼭 지킨다. 교차 인코더는 빨리 과적합하니 평가기를 두고 load_best_model_at_end로 가장 좋았던 점검점을 고르라는 것이다. 8,460줄을 2에폭 돌려도 266스텝뿐이라, 학습 진행의 10%마다 평가를 돌려 곡선이 꺾이는 곳을 보는 것이 가장 값싼 안전장치다.
        </p>
      </div>
    </section>
  );
}
