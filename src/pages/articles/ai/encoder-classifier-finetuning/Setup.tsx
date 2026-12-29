import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EN_BASE_SHORT, EN_TOK_SHORT, EN_RUN_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const TRAIN_CODE = `from datasets import load_dataset
from sklearn.metrics import f1_score
from transformers import (AutoModelForSequenceClassification, AutoTokenizer,
                          Trainer, TrainingArguments)

BASE = "FacebookAI/xlm-roberta-base"          # 후보 하나. 다른 후보로 바꿔 같은 코드를 돌린다
LABELS = ["IT과학", "경제", "사회", "생활문화", "세계", "스포츠", "정치"]

ds = load_dataset("json", data_files={"train": "train_n500.jsonl",
                                      "validation": "dev.jsonl"})
tok = AutoTokenizer.from_pretrained(BASE)
ds = ds.map(lambda b: tok(b["text"], truncation=True, max_length=64), batched=True)

model = AutoModelForSequenceClassification.from_pretrained(
    BASE, num_labels=7,
    id2label=dict(enumerate(LABELS)), label2id={n: i for i, n in enumerate(LABELS)})

def metrics(p):                                # p = (logits [N,7], labels [N])
    return {"macro_f1": f1_score(p[1], p[0].argmax(-1), average="macro")}

args = TrainingArguments(
    output_dir="runs/xlmr_n500_lr3e-5_s0",
    learning_rate=3e-5, num_train_epochs=3, weight_decay=0.01, warmup_steps=0.1,
    per_device_train_batch_size=16, per_device_eval_batch_size=64,
    eval_strategy="epoch", save_strategy="epoch",
    load_best_model_at_end=True, metric_for_best_model="macro_f1", seed=0)

trainer = Trainer(model=model, args=args, train_dataset=ds["train"],
                  eval_dataset=ds["validation"], processing_class=tok,
                  compute_metrics=metrics)
trainer.train()`;

/** 본문 대응: baseline → encoder → run. 토큰 수는 공개 토크나이저 파일(tokenizers 0.23.3)로 YNAT 학습 앞 2만 건을 센 값. */
export default function Setup() {
  return (
    <>
      <section id="baseline" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 이겨야 할 상대부터 세워 둔다</h2>
        <ShortExplainer spec={EN_BASE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습이 잘됐는지는 비교 대상이 있어야 말할 수 있어서 학습 전에 기준선 셋을 먼저 잰다. 하나는 낱말 빈도에 선형 분류기를 얹은 가장 싼 방법이고, 또 하나는 범주 정의를 적은 지시문만 준 작은 공개 생성 모델이며, 마지막은 거기에 범주마다 예시를 하나씩 더한 호출이다.
          </p>
          <p className="leading-7">
            셋 모두 같은 시험셋에서 매크로 F1과 범주별 재현율로 재고, 생성 모델은 출력이 일곱 이름 밖으로 새면 틀린 것으로 센다. 합격선의 "생성 모델 + 예시 7개"가 이 셋째 줄이라 이 점수가 곧 넘어야 할 숫자다.
          </p>
        </div>
      </section>

      <section id="encoder" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 인코더를 고르는 기준은 한국어 토큰이 몇 개로 나오느냐</h2>
        <ShortExplainer spec={EN_TOK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            후보는 한국어로 사전학습한 인코더와 다국어 인코더 하나씩이면 충분하다. 제목이 짧아 최대 길이는 문제가 안 될 것 같지만, 어휘가 한글을 바이트 조각으로 쪼개는 영어 위주 모델이면 같은 제목이 몇 배로 길어지므로 쓸 모델의 토크나이저로 먼저 세어 본다.
          </p>
        </div>
        <div className="my-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">토크나이저</th>
                <th className="py-2 pr-3">어휘 수</th>
                <th className="py-2 pr-3">제목 평균</th>
                <th className="py-2 pr-3">99%</th>
                <th className="py-2">최대</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-2 pr-3">klue/bert-base</td><td className="pr-3">32,000</td><td className="pr-3">13.4</td><td className="pr-3">21</td><td>28</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">xlm-roberta-base</td><td className="pr-3">250,002</td><td className="pr-3">17.3</td><td className="pr-3">26</td><td>31</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">ModernBERT-base(영어 위주)</td><td className="pr-3">50,368</td><td className="pr-3">47.6</td><td className="pr-3">66</td><td>78</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="text-sm leading-6 text-muted-foreground">
            학습 제목 앞 2만 건, 특수 토큰 제외, 2026-12-25에 각 저장소의 tokenizer.json을 tokenizers 0.23.3으로 센 값이다. klue/roberta-base는 klue/bert-base와 같은 수가 나왔다.
          </p>
          <p className="leading-7">
            한국어 어휘는 제목을 13토큰에, 다국어 어휘는 17토큰에 담고 영어 위주 어휘는 48토큰까지 늘리니, 최대 길이를 64로 두면 앞의 둘은 여유가 있고 셋째는 일부가 잘릴 수 있다. 토큰이 많다고 모델이 낱말을 모르는 것은 아니고 비용과 길이가 달라질 뿐이며, 품질은 이어지는 실험이 가린다. 토크나이저를 읽는 법은 <Link to="/cs/ai/tokenizer">토크나이저</Link>에 있다.
          </p>
          <p className="leading-7">
            라이선스도 같이 본다. xlm-roberta-base는 MIT, klue/bert-base는 CC BY-SA 4.0 꼬리표가 붙어 있지만 klue/roberta-base의 모델 카드에는 라이선스 표기가 없었다(2026-12-25 확인). 표기가 없는 모델을 제품에 쓰려면 먼저 원 저장소에 물어야 하고, 고르는 순서의 일반론은 <Link to="/cs/ai/base-model-selection">기반 모델 고르기</Link>가 다룬다.
          </p>
        </div>
      </section>

      <section id="run" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 학습 한 번을 돌리는 파일과 설정</h2>
        <ShortExplainer spec={EN_RUN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래는 transformers 공식 문서의 문장 분류 예(Trainer, DataCollatorWithPadding, eval_strategy)를 이 과제에 맞춰 바꾼 것으로, 작성 환경에는 GPU 학습 장비가 없어 실행하지 않았다. 판은 transformers 5.27.1과 sklearn의 f1_score를 기준으로 적었고(2026-12-25 확인), 쓰는 시점의 문서와 옵션 이름을 다시 맞춰 봐야 한다.
          </p>
        </div>
        <CodePanel title="학습 한 번: 후보 인코더 × 건수 × 학습률 × 시드" code={TRAIN_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            값마다 이유가 있다. 학습률 3e-5는 문서 예의 2e-5 근처에서 잡은 출발점이고 2e-5, 3e-5, 5e-5 셋을 개발용 묶음으로 비교한다. warmup_steps에 소수를 주면 전체 스텝의 비율로 읽히며(0.1이면 첫 10%), load_best_model_at_end는 개발용 매크로 F1이 가장 높았던 에폭의 가중치를 되살린다.
          </p>
          <p className="leading-7">
            잘 돌았다면 로그에 에폭마다 eval_loss와 eval_macro_f1이 한 줄씩 찍히고, 앞 에폭에서 오르던 매크로 F1이 어느 에폭부터 멈춘다(예상 형태다). 첫 에폭에 이미 높게 나오면 라벨 열이 입력으로 새지 않았는지부터 의심해야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="견적 1 · 건수를 정하고 스텝으로 환산"
          question="범주당 8건처럼 아주 적을 때는 에폭을 몇으로 두어야 할까?"
          scope="실효 배치 16, 7개 범주, 전체 학습 45,678건. 스텝 수를 200 이상으로 맞춘다는 것은 이 글이 정한 (가정)이다."
          steps={[
            { label: "총 건수", expression: "7 × 8 = 56,  7 × 64 = 448,  7 × 500 = 3,500", result: "56 / 448 / 3,500 / 45,678", reason: "가장 작은 범주(사회)도 5,133건이라 범주당 500건을 뽑을 수 있다." },
            { label: "에폭당 스텝", expression: "⌈56 ÷ 16⌉ = 4,  ⌈448 ÷ 16⌉ = 28,  ⌈3,500 ÷ 16⌉ = 219", result: "4 / 28 / 219", reason: "에폭 3이면 56건은 12스텝뿐이라 거의 학습이 일어나지 않는다." },
            { label: "에폭 정하기", expression: "E = max(3, ⌈200 ÷ 에폭당 스텝⌉)", result: "50 / 8 / 3", reason: "건수가 적을수록 에폭을 늘려 스텝 수를 맞추되, 과적합이 보이면 개발용 묶음의 점수로 멈춘다." },
            { label: "총 스텝", expression: "4×50 = 200,  28×8 = 224,  219×3 = 657", result: "200 / 224 / 657", reason: "전체 건수는 2,855 × 3 = 8,565스텝이다." },
          ]}
          conclusion="건수가 달라도 스텝 수를 비슷하게 맞춰야 건수의 효과를 학습 횟수의 효과와 섞지 않고 볼 수 있다."
        />
        <CalculationWalkthrough
          title="견적 2 · 메모리와 시간의 자릿수"
          question="한 장짜리 GPU에서 전체 미세조정에는 얼마나 들까?"
          scope="가중치 32비트, AdamW. 매개변수당 가중치 4 + 기울기 4 + 옵티마이저 상태 8 = 16바이트(메모리 계산은 학습 메모리 글 참조). 처리 효율 20 TFLOP/s는 (가정)이다."
          steps={[
            { label: "klue/bert-base", expression: "111,243,522 × 16 B", result: "약 1.78GB", reason: "활성값은 길이 64, 배치 16이라 작다." },
            { label: "xlm-roberta-base", expression: "278,885,778 × 16 B", result: "약 4.46GB", reason: "어휘 25만 개의 임베딩 표가 매개변수의 상당 부분이라 같은 12층인데도 2.5배다." },
            { label: "계산량 하한", expression: "6 × 8,500만 × (45,678 × 20토큰 × 3에폭)", result: "약 1.4 × 10^15 FLOP", reason: "6PT는 앞뒤 계산의 근사이고 8,500만은 임베딩을 뺀 12층의 매개변수, 20토큰은 묶음 안 패딩을 더한 길이(가정)다." },
            { label: "시간 하한", expression: "1.4 × 10^15 ÷ (20 × 10^12)", result: "약 70초", reason: "자료 읽기와 평가가 더해져 실제로는 몇 배가 되므로 50스텝을 직접 돌려 스텝당 시간을 먼저 잰다." },
          ]}
          conclusion="이 과제의 전체 미세조정은 메모리도 시간도 한 장에서 부담이 없고, 비용은 실험 횟수(후보 2 × 건수 4 × 시드 3 = 24번)에서 나온다."
        />
      </section>
    </>
  );
}
