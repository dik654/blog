import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EM_TRAIN_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const TRAIN_CODE = `from datasets import load_dataset
from sentence_transformers import (SentenceTransformer, SentenceTransformerTrainer,
                                   SentenceTransformerTrainingArguments)
from sentence_transformers.sentence_transformer.losses import MultipleNegativesRankingLoss
from sentence_transformers.sentence_transformer.training_args import BatchSamplers

model = SentenceTransformer("intfloat/multilingual-e5-base")
model.max_seq_length = 256           # 문단의 6.6%가 이보다 길어 잘린다(공개 파일 앞 5,000개 기준)

ds = load_dataset("json", data_files="hard_n_tuple.jsonl")["train"]   # anchor, positive, negative_1..3
def prefix(r):                       # 접두어는 학습·색인·질의 세 곳에서 같아야 한다
    return {"anchor": "query: " + r["anchor"], "positive": "passage: " + r["positive"],
            **{f"negative_{i}": "passage: " + r[f"negative_{i}"] for i in (1, 2, 3)}}
ds = ds.map(prefix).train_test_split(test_size=0.01, seed=0)         # 1%는 손실 확인용

loss = MultipleNegativesRankingLoss(model)           # 배율 scale=20 이 기본값

args = SentenceTransformerTrainingArguments(
    output_dir="models/e5-ko-synth",
    num_train_epochs=1, per_device_train_batch_size=64,
    learning_rate=2e-5, warmup_steps=0.1, bf16=True,
    batch_sampler=BatchSamplers.NO_DUPLICATES,       # 배치 안 음성 예 손실에 권하는 설정
    eval_strategy="steps", eval_steps=0.1, save_strategy="steps", save_steps=0.1,
    save_total_limit=2, logging_steps=0.01)

trainer = SentenceTransformerTrainer(model=model, args=args, train_dataset=ds["train"],
                                     eval_dataset=ds["test"], loss=loss)
trainer.train()
model.save_pretrained("models/e5-ko-synth/final")    # 개발 질의 평가는 여기서 한 번만`;

/** 본문 대응: train. 값은 sentence-transformers 학습 개요 문서의 예(2e-5, 예열 0.1, 배치 중복 없음)를 따르고 배치 64는 이 글의 선택. */
export default function Run() {
  return (
    <section id="train" data-teach-level="4" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">7. 학습을 돌리는 파일과 시간 견적</h2>
      <ShortExplainer spec={EM_TRAIN_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          아래는 sentence-transformers 6.x의 학습 개요 문서 예(MultipleNegativesRankingLoss, 중복 없는 배치 추출기, 학습률 2e-5, 예열 10%)를 이 과제에 맞춰 바꾼 것이고 작성 환경에는 GPU 학습 장비가 없어 실행하지 않았다. 6.x에서 모듈 경로가 바뀌어 예전 글의 import는 그대로 안 맞을 수 있으니 문서의 현재 경로를 따랐다(2026-12-25 확인).
        </p>
      </div>
      <CodePanel title="학습 한 번: 질문 9만 개와 음성 예 셋 (문서 예를 바꿈, 미실행)" code={TRAIN_CODE} lang="python" />
      <div className={PROSE}>
        <p className="leading-7">
          평가는 학습 중에 개발 질의로 하지 않고 1%만 떼어 둔 합성 쌍의 손실로 지켜본다. 개발 213개로 체크포인트를 고르기 시작하면 그 점수가 시험이면서 선택 기준이 되어 부풀기 때문이다. 정상이라면 손실이 첫 10%에서 가장 빨리 내려가고 이후 완만해지며(예상 형태다), 처음부터 거의 0이면 음성 예 열이 정답과 같은 문단으로 채워진 것은 아닌지 열을 열어 본다.
        </p>
        <p className="leading-7">
          배치 64에 질문마다 정답 하나와 음성 셋이 붙으니 한 스텝에 문장 320개가 한꺼번에 모델을 지나고, 이 활성값이 메모리를 정한다. 넘치면 배치를 줄이기보다 CachedMultipleNegativesRankingLoss로 바꾸는 것이 낫다. 소스에서 확인한 mini_batch_size 기본값 32로 쪼개 계산해 메모리를 아끼면서도 배치 안 음성 예의 수는 그대로 두기 때문이다.
        </p>
      </div>
      <CalculationWalkthrough
        title="견적 · 스텝 수와 시간, 메모리"
        question="질문 9만 개를 한 에폭 학습하면 얼마나 걸릴까?"
        scope="스텝당 0.9초는 (가정)이고 실제로는 50스텝을 돌려 잰 값으로 바꾼다. 메모리는 매개변수당 16바이트(가중치·기울기·옵티마이저 상태, 32비트 기준)다."
        steps={[
          { label: "스텝 수", expression: "⌈90,000 ÷ 64⌉", result: "1,407스텝", reason: "한 에폭이고 1%를 떼면 약 1,390스텝이다." },
          { label: "스텝당 문장", expression: "64 × (질문 1 + 정답 1 + 음성 3)", result: "320개", reason: "질문 쪽은 짧고 문단 쪽이 길어 시간은 문단이 정한다." },
          { label: "시간", expression: "1,407 × 0.9초", result: "약 21분", reason: "평가와 저장 시간이 더해지고 최대 길이 256에서 잘리는 문단은 6.6%다." },
          { label: "고정 메모리", expression: "278,044,162 × 16 B", result: "약 4.45GB", reason: "활성값은 별도이고 배치와 길이에 비례해 늘어난다." },
        ]}
        conclusion="한 번 학습은 20분대로 가볍고, 비용은 질문을 만드는 호출과 뒤에서 보는 색인 재생성이 더 크다."
      />
    </section>
  );
}
