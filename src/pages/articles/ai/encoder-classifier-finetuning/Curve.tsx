import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EN_CURVE_SHORT, EN_PAIR_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const SETFIT_CODE = `from datasets import load_dataset
from setfit import SetFitModel, Trainer, TrainingArguments, sample_dataset

ds = load_dataset("json", data_files={"train": "train_all.jsonl", "validation": "dev.jsonl"})
train8 = sample_dataset(ds["train"], label_column="label", num_samples=8)   # 범주당 8건

model = SetFitModel.from_pretrained(
    "<다국어 문장 임베딩 모델>",                    # 한국어를 아는 것으로 직접 고른다
    labels=["IT과학", "경제", "사회", "생활문화", "세계", "스포츠", "정치"])

args = TrainingArguments(batch_size=16, num_epochs=4, eval_strategy="epoch",
                         save_strategy="epoch", load_best_model_at_end=True)
trainer = Trainer(model=model, args=args, train_dataset=train8,
                  eval_dataset=ds["validation"], metric="accuracy",
                  column_mapping={"text": "text", "label": "label"})
trainer.train()`;

/** 본문 대응: curve → fewshot. 논문 값은 "저자 평가", 건수·시드는 이 글의 실험 설계(가정). */
export default function Curve() {
  return (
    <>
      <section id="curve" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 건수를 바꿔 같은 학습을 네 번 돌린다</h2>
        <ShortExplainer spec={EN_CURVE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "몇 건이면 되나"에는 일반 답이 없다. 기반 모델이 이미 아는 것에서 과제가 얼마나 먼지에 달려 있어서 내 과제로 곡선을 그려 알아낸다. 방법은 단순해서 범주당 8건, 64건, 500건, 전체로 학습 자료를 줄여 같은 설정으로 학습하고 같은 시험셋에서 재면 된다.
          </p>
          <p className="leading-7">
            한 점마다 시드를 세 개씩 바꿔 평균과 표준편차를 내는 것은 건수가 적을수록 어떤 건을 뽑았느냐에 따라 점수가 크게 흔들리기 때문이다. 또 이 곡선의 가로축은 라벨 건수라서 스텝을 가로축으로 삼는 <Link to="/cs/ai/learning-curve-tracking">학습 곡선 추적</Link>과 다르다.
          </p>
        </div>
        <pre className={PRE}>{`# 건수별 학습 파일: 범주마다 n건을 시드로 뽑는다
train_n8_s0.jsonl  train_n8_s1.jsonl  train_n8_s2.jsonl      # 56건 × 3
train_n64_s0.jsonl ...                                       # 448건 × 3
train_n500_s0.jsonl ...                                      # 3,500건 × 3
train_all.jsonl                                              # 45,678건 (시드는 학습 쪽만)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            결과표는 행이 기준선 셋과 건수 넷, 열이 매크로 F1(평균 ± 표준편차), 가장 약한 범주의 재현율, 건당 추론 비용(상대값)이다. 이 글은 학습을 돌리지 않았으니 칸을 비워 두고, 칸을 채운 다음 읽는 규칙만 정해 둔다. 다음 건수로 넘어갈 때 평균이 표준편차의 두 배 넘게 올랐으면 아직 오르는 중이고, 그보다 덜 올랐으면 라벨을 더 만드는 값이 줄었다고 본다(이 글이 정한 규칙이고 통계 검정은 아니다).
          </p>
          <p className="leading-7">
            눈여겨볼 점이 하나 있다. 이 실험에서는 개발용 묶음이 4,500건쯤이라 학습 56건보다 훨씬 크다. 실제 프로젝트에서는 그 개발용 라벨도 사람이 붙인 것이라 비용에 들어가므로, 라벨 예산이 수백 건이면 학습과 개발과 시험에 나눠 써야 하고 그만큼 곡선의 왼쪽 점이 불안해진다.
          </p>
          <p className="leading-7">
            공개된 비교 연구도 참고가 된다. 영어와 독일어 텍스트 분류 네 과제에서 RoBERTa-large를 50, 100, 200, 500, 1,000건으로 학습한 연구는, 적은 양에서 중간 양으로 갈 때 점수가 빠르게 오르다 포화하고 200~500건 사이가 알맞은 지점이라고 평가했다. 200건을 넘기면 예시 없이 지시문만 준 BART 호출을 앞섰다(저자 평가, 시험셋 200건, 한국어 아님).
          </p>
          <p className="leading-7">
            내 과제의 곡선이 같은 모양이라는 보장은 없으니 이 값은 실험 설계의 눈금으로만 쓴다.
          </p>
        </div>
      </section>

      <section id="fewshot" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 범주당 8건뿐일 때는 짝을 지어 가르친다</h2>
        <ShortExplainer spec={EN_PAIR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            라벨이 정말 적으면 SetFit이라는 방법을 써 볼 수 있다. 문장 임베딩 모델을 먼저 대조 학습으로 맞추고(같은 범주의 두 제목은 가깝게, 다른 범주는 멀게) 그 위에 로지스틱 회귀 같은 분류 머리를 붙이는 두 단계인데, 첫 단계에서 라벨 몇 건이 짝으로 늘어난다는 점이 핵심이다.
          </p>
          <p className="leading-7">
            범주당 8건이면 56건이다. 같은 범주 안의 짝은 범주마다 8 × 7 ÷ 2 = 28개라 일곱 범주에서 196개이고, 전체 짝 56 × 55 ÷ 2 = 1,540개에서 이것을 뺀 1,344개가 다른 범주끼리의 짝이다(고를 수 있는 짝의 상한이고 실제로는 일부만 뽑아 쓴다).
          </p>
          <p className="leading-7">
            논문은 영어 분류 묶음에서 범주당 8건일 때 SetFit이 일반 미세조정보다 평균 19.3점 높았고 64건이 되면 5.6점으로 좁혀졌다고 보고한다(저자 평가). 건수가 늘수록 이 방법의 이점이 줄어든다는 뜻이라, 범주당 수백 건이 가능하면 일반 미세조정이 더 단순하다.
          </p>
          <p className="leading-7">
            라이브러리는 SetFit 1.2.0(2026-09-04 공개, Apache-2.0)이고, 아래는 저장소 README의 예를 이 과제에 맞춰 바꾼 것으로 실행하지 않았다. 패키지 정보는 sentence-transformers 3 이상을 요구하지만 지금의 6.x 판과 같이 도는지는 확인하지 못했으니 쓰기 전에 설치부터 시험해 봐야 한다.
          </p>
        </div>
        <CodePanel title="SetFit: 범주당 8건에서 시작 (README 예를 바꿈, 미실행)" code={SETFIT_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            다른 길로, 큰 모델이 붙인 초벌 라벨을 사람이 표본 검수해 인코더 학습에 쓰는 방법도 있다. 이때는 교사 라벨에 오류가 섞이므로 시험셋만큼은 사람이 직접 붙인 것으로 두어야 하고, 초벌 라벨을 만드는 절차는 <Link to="/cs/ai/synthetic-training-data-recipes">합성 학습 자료</Link>에서 다룬다.
          </p>
        </div>
        <CalculationWalkthrough
          title="손으로 따라가는 짝의 수"
          question="범주당 8건은 대조 학습에서 몇 개의 짝이 될까?"
          scope="일곱 범주, 범주당 8건. 짝은 순서 없이 센 상한이다."
          steps={[
            { label: "전체 건수", expression: "7 × 8", result: "56건", reason: "라벨 건수는 이것뿐이다." },
            { label: "같은 범주 짝", expression: "7 × (8 × 7 ÷ 2)", result: "196개", reason: "가깝게 당길 짝이다." },
            { label: "전체 짝", expression: "56 × 55 ÷ 2", result: "1,540개", reason: "서로 다른 두 건을 고르는 경우의 수다." },
            { label: "다른 범주 짝", expression: "1,540 − 196", result: "1,344개", reason: "멀리 밀어낼 짝이다." },
          ]}
          conclusion="라벨 56건이 학습 신호로는 1,500개가 넘는 짝이 되지만, 새 정보가 늘어난 것은 아니라서 라벨 오류 한 건이 수십 개 짝을 오염시킨다."
        />
      </section>
    </>
  );
}
