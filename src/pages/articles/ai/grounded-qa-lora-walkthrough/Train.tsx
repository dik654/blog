import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GROUNDED_QA_SLICES_SHORT } from "./viz/slices.shorts";
import { PRE, PROSE, RefTable } from "./ui";
import MemoryBarsViz from "./viz/MemoryBarsViz";
import { GQ_RUN_SHORT } from "./viz/sections.shorts";

const CONFIG = `# 설정 조각 — 실행해 보지 않았다. 이름과 기본값은 2026-12-25의 TRL 1.20.0·PEFT 0.22.0 문서 기준
import torch
from datasets import load_dataset
from peft import LoraConfig
from transformers import BitsAndBytesConfig
from trl import SFTConfig, SFTTrainer

bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                         bnb_4bit_use_double_quant=True, bnb_4bit_compute_dtype=torch.bfloat16)
lora = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                  target_modules="all-linear", task_type="CAUSAL_LM")
args = SFTConfig(
    output_dir="out/grounded-qa-v1",
    num_train_epochs=3, learning_rate=2e-4, lr_scheduler_type="cosine", warmup_steps=12,
    per_device_train_batch_size=4, gradient_accumulation_steps=4,   # 실효 배치 16
    max_length=1400, assistant_only_loss=True,                      # 답 칸에만 손실
    eval_strategy="steps", eval_steps=20, save_steps=20, save_total_limit=3,
    load_best_model_at_end=True, metric_for_best_model="eval_loss",
    logging_steps=10, model_init_kwargs={"dtype": torch.bfloat16},
)
trainer = SFTTrainer(model="<기반 모델 id>", args=args, peft_config=lora, quantization_config=bnb,
                     train_dataset=load_dataset("json", data_files="train.jsonl", split="train"),
                     eval_dataset=load_dataset("json", data_files="valid.jsonl", split="train"))
trainer.train()`;

/** 본문 대응: 3(run) → 4(eval). 숫자는 ../grounded-qa-lora-walkthrough.tsx 머리 주석의 공유 숫자(모두 가정, 실행하지 않음). */
export default function Train() {
  return (
    <>
      <section id="run" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 4비트 기반에 LoRA를 얹어 246스텝</h2>
        <ShortExplainer spec={GQ_RUN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구는 기준 조합인 transformers, PEFT, TRL로 잡는다. 자료가 문자열이 되는 과정과 손실이 걸리는 자리를 직접 볼 수 있어서다. 아래가 이 과제의 설정 전체인데, 옵션 이름과 기본값이 판마다 달라서 판을 적어 두었다. 실행은 해 보지 못했으니 처음 돌릴 때 나오는 오류 메시지는 문서와 대조해야 한다.
          </p>
        </div>
        <pre className={PRE}>{CONFIG}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            값마다 까닭이 있다. PEFT 문서는 target_modules를 all-linear로 주면 출력층을 뺀 모든 선형층이 대상이라고 적고, 기본값 r=8·lora_alpha=8은 배율이 1이라서 명시했다. 학습률 2e-4는 4비트 LoRA 연구와 도구 문서의 출발점이지만 TRL 문서는 어댑터에 1e-4 안팎을 말하므로, 둘을 모두 돌려 검증 손실을 견주는 편이 낫다.</p>
          <p className="leading-7">
            gradient_checkpointing은 SFTConfig 기본값이 켜짐이라 따로 쓰지 않았고, 답에만 손실을 거는 assistant_only_loss는 기본이 꺼짐이라 직접 켰다. 도구 선택과 실패를 읽는 법은 <Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>에, LoRA의 원리는 <Link to="/cs/ai/lora-finetuning">LoRA·QLoRA</Link>에 있다.
          </p>
          <p className="leading-7">
            스텝 수부터 센다. 한 번에 4건을 올려 네 번 모은 뒤 갱신하므로 갱신 하나가 16건이고, 1,300 ÷ 16 = 81.25를 올려 에폭당 82스텝, 3에폭이면 246스텝이다. 예열 12스텝은 그 5% 안팎이고, 20스텝마다 재는 검증은 열두 번 나온다.
          </p>
          <p className="leading-7">
            메모리는 덩어리로 나눠 견적한다. 실제 모델을 모르므로 구조를 가정했는데(36층, 은닉 2,560, 질의 투영 출력 4,096, 키·값 1,024, MLP 폭 9,728, 어휘 15만), 실제 값을 넣어 같은 식을 다시 풀면 된다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 24GB 한 장에 들어가는가"
          question="40억 매개변수 기반을 4비트로 올리고 r=16 LoRA를 붙이면 메모리는 어느 자리수일까?"
          scope="가정한 구조입니다. 40억 매개변수, 36층, 어댑터 가중치·기울기를 32비트로 두고 Adam 상태 2개를 32비트로 둠, 배치 4, 길이 1,400. 실제 사용량이 아니라 자리수 견적이다."
          steps={[
            { label: "기반 가중치", expression: "4 × 10⁹ × 4.13비트 ÷ 8", result: "약 2.07GB", reason: "4비트에 양자화 상수가 더해져 매개변수당 약 4.13비트다. 양자화하지 않는 임베딩은 따로 더해야 한다." },
            { label: "LoRA 매개변수 수", expression: "16 × [(2,560+4,096) + 2×(2,560+1,024) + (4,096+2,560) + 3×(2,560+9,728)] × 36층", result: "33,030,144", reason: "선형층 하나의 LoRA는 r × (입력 + 출력)이고 층당 917,504개에 36층을 곱한다." },
            { label: "어댑터 장부", expression: "33.03M × (4 + 4 + 8)바이트", result: "약 0.53GB", reason: "가중치 4, 기울기 4, Adam 상태 둘 8바이트다." },
            { label: "층 입력 보관", expression: "4 × 1,400 × 2,560 × 2바이트 × 36층", result: "약 1.03GB", reason: "체크포인팅을 켜면 층마다 입력만 남기고 나머지는 역전파 때 다시 계산한다." },
            { label: "로짓", expression: "4 × 1,400 × 150,000 × 2바이트", result: "약 1.68GB", reason: "어휘가 크면 마지막 출력이 가중치 다음으로 크다. 32비트로 올려 계산하면 그 사본이 두 배 크기인 약 3.36GB만큼 더 든다." },
            { label: "합", expression: "2.07 + 0.53 + 1.03 + 1.68", result: "약 5.3GB(로짓을 32비트로 올리면 약 8.7GB)", reason: "여기에 계산 작업 공간이 더해지므로 24GB 안에 들어올 것으로 보지만 한 스텝 돌려 최대 사용량을 재야 한다." },
          ]}
          conclusion="가정한 구조에서 가중치와 어댑터는 3GB가 안 되고, 길이와 어휘가 만드는 활성값과 로짓이 나머지를 정한다."
          caveats={["구조 값과 어휘 크기는 가정이고 실제 모델의 수치로 바꿔 다시 풀어야 한다.", "넘칠 때는 길이, 배치(누적을 늘려 실효 배치 유지), 체크포인팅 순으로 줄이고 대상 모듈 줄이기는 효과가 가장 작다."]}
        />
        <MemoryBarsViz />
        <div className={PROSE}>
          <p className="leading-7">
            시간도 식으로만 어림한다. 한 에폭의 토큰은 1,300 × 650 = 845,000이라 3에폭이면 약 253만이고, 체크포인팅을 켠 LoRA의 계산량을 6 × 매개변수 × 토큰으로 보면 6 × 4×10⁹ × 2.535×10⁶ ≈ 6.1×10¹⁶이다.</p>
          <p className="leading-7">
            4비트를 풀어 쓰는 비용 때문에 GPU가 실제로 내는 처리량은 낮아지는데, 유효 처리량을 초당 10×10¹²에서 30×10¹²로 가정하면 약 6,100초(100분)에서 약 2,000초(34분) 사이가 된다. 믿을 만한 것은 한 시간 안팎이라는 자리수뿐이다.
          </p>
          <p className="leading-7">
            돌리는 동안에는 학습 손실이 처음 수십 스텝에 빠르게 내려가는지, 검증 손실이 2에폭 뒤에 오르는지, 50스텝마다 고정 프롬프트 다섯 개의 생성이 끝맺는지를 본다. 손실이 처음부터 0에 가깝거나 내려가지 않으면 라벨 위치와 학습률부터 의심해야 한다.
          </p>
          <p className="leading-7">
            이 과제는 특히 과적합에 약하다. 조각 600개에서 질문 1,300건이 나왔으니 한 조각이 평균 2.2번 나오고, 3에폭이면 같은 조각을 6.5번쯤 보게 되기 때문이다. 검증 손실이 2에폭에서 오르기 시작하면 그 체크포인트가 가장 가까운 후보다.
          </p>
        </div>
      </section>

      <section id="eval" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 시험 200문항 채점과 판정 연습</h2>
        <ShortExplainer spec={GROUNDED_QA_SLICES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            채점은 기계가 하는 몫과 사람이 읽는 몫으로 나눈다. 인용 일치는 답의 괄호에서 법령명과 조 번호를 뽑아 정답 조각과 견주고, 없다고 답했는지는 고정 문장으로 시작하는지로 센다. 근거에 없는 내용을 지어냈는지는 규칙으로 잴 수 없으니 사람이 50건을 읽는다. 채점 절차 일반은 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델을 합격시키기</Link>에 있다.
          </p>
          <p className="leading-7">
            건수가 작으면 점수에 불확실성이 따라붙는다. 168문항에서 90%의 95% 신뢰구간 반폭은 1.96 × √(0.9 × 0.1 ÷ 168) = 약 4.5점이고, 32문항에서 85%의 반폭은 약 12.4점이나 된다. 경계에 걸린 점수를 합격이라 단정하지 말고 경계로 표시해 문항이나 표본을 늘려야 하는 까닭이다.
          </p>
          <p className="leading-7">
            아래 표는 판정하는 법을 연습하려고 만든 가상 결과이며 측정이 아니다. 기준선 두 줄과 LoRA 한 줄이 이렇게 나왔다고 치고 기준 여섯 개를 차례로 대 본다.
          </p>
        </div>
        <RefTable
          head={["", "ⓐ 인용 일치", "ⓑ 없다고 답함", "ⓒ 잘못된 거절", "ⓓ 지어낸 답", "ⓔ 일반 100건"]}
          rows={[
            ["기준선 ① 지시문", "103/168 (61.3%)", "11/32 (34.4%)", "2/168 (1.2%)", "14/50", "71"],
            ["기준선 ② 예시 3개", "128/168 (76.2%)", "17/32 (53.1%)", "3/168 (1.8%)", "9/50", "71"],
            ["LoRA", "154/168 (91.7%)", "29/32 (90.6%)", "6/168 (3.6%)", "3/50", "69"],
          ]}
          min="44rem"
        />
        <div className={PROSE}>
          <p className="leading-7">
            ⓐ는 154건이 기준 152건을 넘지만 반폭이 약 4.2점이라 하한이 87.5%까지 내려가므로 경계로 둔다. ⓑ는 29건으로 기준 28건을 넘고, ⓒ는 6건으로 기준 8건 이하이며, ⓓ는 3건이라 5건 이하이면서 기준선 ②의 9건보다 적다. ⓔ는 71에서 69로 2건 줄어 3건 안이다.
          </p>
          <p className="leading-7">
            LoRA와 ②는 같은 문항으로 짝지어 견줄 수 있다. LoRA만 맞힌 문항이 30건, ②만 맞힌 문항이 4건이면 128 − 4 + 30 = 154로 표와 맞고, 엇갈린 34건으로 따진 양측 확률이 약 6×10⁻⁶이라 우연으로 설명하기 어렵다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            문제는 ⓕ다. 뺀 법 D는 100건 중 87건(87%), 학습한 법은 68건 중 67건(98.5%)이라 격차가 11.5점이고, 두 비율 차이의 95% 반폭이 약 7.2점이니 잡음만으로는 설명이 안 되며 기준 5점도 넘는다. 이 가상 결과의 판정은 불합격이다.
          </p>
          <p className="leading-7">
            전체 점수가 합격선을 넘어도 떨어지는 까닭은 합격 기준이 평균 하나가 아니라 여러 조건을 따로 만족해야 하는 묶음이기 때문이다. 평균으로는 학습한 법의 높은 점수가 뺀 법의 낮은 점수를 덮어 버린다. 기준을 묶어 두는 일반 방법은 <Link to="/cs/ai/domain-task-finetuning#behavior-release">과제 미세조정의 행동 판정</Link>에 있다.
          </p>
        </div>
      </section>
    </>
  );
}
