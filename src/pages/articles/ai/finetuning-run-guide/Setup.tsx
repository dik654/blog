import { Link } from "react-router-dom";
import CodeBlock from "./viz/CodeBlock";
import StepTimelineViz from "./viz/StepTimelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FT_RUN_CONFIG_SHORT, FT_RUN_TOOLS_SHORT, FT_RUN_VALUES_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const CONFIG = `import torch
from datasets import load_dataset
from peft import LoraConfig
from transformers import BitsAndBytesConfig
from trl import SFTConfig, SFTTrainer

data = load_dataset("json", data_files={"train": "train.jsonl", "validation": "valid.jsonl"})

bnb = BitsAndBytesConfig(
    load_in_4bit=True,                      # 기반 가중치를 4비트로 적재
    bnb_4bit_quant_type="nf4",              # 학습용 4비트 자료형(문서 권고)
    bnb_4bit_compute_dtype=torch.bfloat16,  # 계산은 16비트로
    bnb_4bit_use_double_quant=True,         # 양자화 상수를 한 번 더 양자화(약 0.4비트/매개변수 절약)
)
lora = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05,  # 배율 alpha/r = 2
    target_modules="all-linear",             # 출력층 빼고 모든 선형층
    task_type="CAUSAL_LM",
)
args = SFTConfig(
    output_dir="out-qa-lora",
    max_length=2048,                       # 기본값 1,024는 긴 자료를 말없이 자른다
    per_device_train_batch_size=2,
    gradient_accumulation_steps=8,         # 실효 배치 2 x 8 = 16
    num_train_epochs=3,
    learning_rate=1e-4,                    # 어댑터 학습에 문서가 권하는 값 근처
    lr_scheduler_type="cosine",
    warmup_steps=15,
    assistant_only_loss=True,              # 답변 토큰에만 손실
    model_init_kwargs={"dtype": torch.bfloat16},
    eval_strategy="steps", eval_steps=15,
    save_strategy="steps", save_steps=15,
    logging_steps=10,
)
trainer = SFTTrainer(
    model="<기반 모델 ID>",
    args=args,
    train_dataset=data["train"],
    eval_dataset=data["validation"],
    peft_config=lora,
    quantization_config=bnb,
)
trainer.train()`;

const LOG = `{'loss': 1.93, 'grad_norm': 0.71, 'learning_rate': 6.7e-05, 'entropy': 2.05,
 'num_tokens': 160000.0, 'mean_token_accuracy': 0.58, 'epoch': 0.13}
{'eval_loss': 1.71, 'epoch': 0.2}`;

/** 본문 대응: tools(4절) → config(5절) → start-values(6절) → steps(7절). 숫자는 ../finetuning-run-guide.tsx 머리 주석. */
export default function Setup() {
  return (
    <>
      <section id="tools" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 처음 한 번은 기준 조합으로</h2>
        <ShortExplainer spec={FT_RUN_TOOLS_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
설정은 transformers, PEFT, TRL 세 라이브러리를 쓰는 기준 조합으로 보여 준다. 2026-12-25에 연 문서의 판은 TRL 1.20.0, PEFT 0.22.0, transformers 5.27.0이고 4비트 적재는 bitsandbytes가 맡는다. 판이 바뀌면 옵션 이름도 바뀔 수 있어서 아래 조각마다 이 판 번호를 붙였다.
</p>
<p className="leading-7">
처음 한 번을 이 조합으로 하는 까닭은 자료가 어떻게 문자열이 되고 손실이 어디에 걸리는지를 코드에서 그대로 볼 수 있어서다. 설정 파일 하나로 돌리는 도구나 화면형 도구는 반복 실험에 편하겠지만 이번에 문서를 열어 보지 못해 옵션 이름은 적지 않았다. 도구들이 의존 라이브러리 판을 좁게 고정하는 경우가 많으니 도구마다 가상 환경을 따로 두라는 것도 문서에서 확인한 문장이 아니라 이 글의 권고다.
</p>
          </div>
      </section>

      <section id="config" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 설정 한 장에서 정할 일곱 항목</h2>
        <ShortExplainer spec={FT_RUN_CONFIG_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
아래는 학습 파일 1,200건과 검증 파일 100건으로 4비트 LoRA를 돌리는 설정이다. 자료 한 줄의 모양은 <Link to="/cs/ai/chat-format-and-loss-masking">채팅 템플릿과 손실 마스킹 글</Link>에서 다루고, 기반 모델은 고르는 법이 따로 있어 ID를 비워 두었다.
</p>
          </div>
        <CodeBlock caption="학습 설정 한 장 (TRL 1.20.0, PEFT 0.22.0, transformers 5.27.0 문서 기준, 2026-12-25 확인. 실행하지 않은 조각)">{CONFIG}</CodeBlock>
        <div className={PROSE}>
<p className="leading-7">
정할 일곱 항목은 적재 방식(bnb), 어댑터 모양(lora), 최대 길이, 배치와 누적, 학습률과 일정, 손실이 걸리는 자리, 검증 주기다. 이 가운데 기본값에 맡기면 조용히 틀어지는 것이 셋 있다.
</p>
<p className="leading-7">
먼저 최대 길이다. SFTConfig의 max_length 기본값은 1,024이고 넘는 부분은 뒤에서 잘려 나가며(truncation_mode는 keep_start만 지원한다) 종료 표지까지 함께 사라진다. 그래서 자료 길이의 95% 분위수를 먼저 재서 정하되, 답이 줄 끝에 오는 자료라면 잘리는 5%에서 답이 없어지니 최대값에 가깝게 잡고 그보다 긴 줄은 파일에서 뺀다.
</p>
<p className="leading-7">
모델의 정밀도도 걸린다. TRL 문서는 model_init_kwargs에 dtype을 주지 않으면 32비트로 올린다고 적고 있는데, transformers가 설정 파일의 정밀도를 따르는 것과 다르므로 위 조각처럼 명시한다. 세 번째는 LoRA 기본값이며 아래 표에 모았다.
</p>
          </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">LoraConfig 항목</th>
                <th className="py-2 pr-3">기본값(PEFT 0.22.0 문서)</th>
                <th className="py-2">이 글의 설정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">r</td>
                <td className="py-2 pr-3">8</td>
                <td className="py-2">16</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">lora_alpha</td>
                <td className="py-2 pr-3">8, 배율은 alpha ÷ r = 1</td>
                <td className="py-2">32, 배율 2</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">lora_dropout</td>
                <td className="py-2 pr-3">0.0</td>
                <td className="py-2">0.05</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">target_modules</td>
                <td className="py-2 pr-3">없음(모델 구조에 따라 고르고, 모르는 구조면 오류)</td>
                <td className="py-2">"all-linear"(출력층 제외 모든 선형층)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">use_rslora</td>
                <td className="py-2 pr-3">꺼짐, 배율 alpha ÷ r</td>
                <td className="py-2">꺼짐(켜면 배율이 alpha ÷ √r)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
<p className="leading-7">
LoraConfig()를 비워 두면 랭크 8에 배율 1이고 대상은 모델 구조에 맡겨진다. 논문이나 블로그의 설정을 따라 해서 같은 모델을 얻으려면 위 다섯 줄을 모두 명시해야 한다. DoRA나 rsLoRA 같은 변형을 고르는 기준은 LoRA 변형 글이 다룬다.
</p>
          </div>
      </section>

      <section id="start-values" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 출발값마다 출처를 적어 두면</h2>
        <ShortExplainer spec={FT_RUN_VALUES_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
하이퍼파라미터는 정답이 아니라 출발점이라서, 값마다 출처를 적어 두어야 나중에 무엇을 바꿔 볼지 알 수 있다. 문서에서 확인한 값과 이 글이 정한 가정 값은 한 표에서 구분했다.
</p>
          </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목</th>
                <th className="py-2 pr-3">출발값</th>
                <th className="py-2">근거</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">학습률</td>
                <td className="py-2 pr-3">1e-4, 5e-5와 2e-4도 돌려 비교</td>
                <td className="py-2">TRL 문서: 어댑터 학습에는 보통 1e-4 안팎. SFTConfig 기본값 2e-5는 전체 미세조정용 크기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">에폭</td>
                <td className="py-2 pr-3">3, 검증 손실을 보고 줄임</td>
                <td className="py-2">SFTConfig 기본값(3.0). 건수가 적으면 외우기가 빠르므로 곡선으로 판단</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">실효 배치</td>
                <td className="py-2 pr-3">16(2 × 누적 8)</td>
                <td className="py-2">이 글의 가정. 메모리에 맞춰 장치당 배치만 바꾸고 곱은 유지</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">예열 스텝</td>
                <td className="py-2 pr-3">15(전체의 약 7%)</td>
                <td className="py-2">SFTConfig 기본값은 0. 15는 이 글의 가정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">기울기 노름 상한</td>
                <td className="py-2 pr-3">1.0</td>
                <td className="py-2">SFTConfig 기본값(max_grad_norm)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">랭크·배율·드롭아웃</td>
                <td className="py-2 pr-3">16, 2배, 0.05</td>
                <td className="py-2">이 글의 가정. 형식과 말투면 더 작게, 새 능력이면 더 크게 시험</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
<p className="leading-7">
학습률만 둘 이상 돌려 보라는 까닭은 곡선 모양이 학습률에 가장 민감해서다. 같은 자료와 시드로 5e-5, 1e-4, 2e-4 세 번을 돌려 검증 손실 바닥이 가장 낮고 곡선이 튀지 않는 값을 고르면 된다. 비용은 세 배지만 이 규모에서는 한 번이 짧다.
</p>
          </div>
      </section>

      <section id="steps" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 스텝 수부터 손으로 계산해 보기</h2>
        <StepTimelineViz />
        <div className={PROSE}>
<p className="leading-7">
스텝 수는 자료 건수 ÷ 실효 배치 × 에폭이다. 학습 1,200건에 실효 배치 16이면 한 에폭이 75스텝, 3에폭이면 225스텝이다. 예열 15스텝은 그 약 7%이고 검증은 15스텝마다라 모두 15번 돈다. 미리 계산해 두면 스텝당 시간을 한 번만 재도 총 시간이 나오고, 곡선에서 75스텝마다 에폭이 바뀌는 것도 읽힌다. 건수가 두 배면 스텝도 두 배이니 예열과 검증 주기를 같이 고쳐야 한다.
</p>
          </div>
        <div className={PROSE}>
<p className="leading-7">
학습이 돌기 시작하면 로그가 이 계산과 맞는지부터 본다. 아래는 문서에 나온 지표 이름(loss, grad_norm, learning_rate, entropy, num_tokens, mean_token_accuracy, epoch)으로 만든 예상 형태이고 값은 가상이다.
</p>
          </div>
        <CodeBlock caption="10스텝째 로그(예상 형태, 값은 가상. 예열 중이라 학습률이 6.7e-05 = 15분의 10 × 1e-4)">{LOG}</CodeBlock>
        <div className={PROSE}>
<p className="leading-7">
10스텝째는 예열 15스텝 중 10번째라 학습률이 1e-4의 15분의 10인 6.7e-05여야 하고, 에폭은 10 ÷ 75 = 0.13이어야 한다. 로그가 이 계산과 어긋나면 설정이 의도와 다르게 들어간 것이다.
</p>
          </div>
      </section>
    </>
  );
}
