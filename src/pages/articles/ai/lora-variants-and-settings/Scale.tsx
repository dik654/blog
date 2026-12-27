import { Link } from "react-router-dom";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LV_ALPHA_SHORT, LV_PLUS_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const TOY_CODE = `import numpy as np

def run(r, scale, lr_b_ratio=1.0, d=256, steps=300, lr=1e-3, seed=0):
    rng = np.random.default_rng(seed)
    target = rng.standard_normal((d, 32)) @ rng.standard_normal((32, d)) * 3 / np.sqrt(32 * d)  # 랭크 32인 정답 변화량
    A = rng.uniform(-1 / np.sqrt(d), 1 / np.sqrt(d), (r, d))   # A는 작은 난수
    B = np.zeros((d, r))                                         # B는 0에서 출발
    m = {k: [np.zeros_like(p), np.zeros_like(p)] for k, p in (("A", A), ("B", B))}
    first = None
    for t in range(1, steps + 1):
        X = rng.standard_normal((64, d))
        err = X @ (scale * B @ A - target).T                     # 예측 - 정답
        dW = err.T @ X / 64                                      # 변화량 ΔW에 대한 기울기
        for k, p, g, lr_k in (("A", A, scale * B.T @ dW, lr), ("B", B, scale * dW @ A.T, lr * lr_b_ratio)):
            m[k][0] = 0.9 * m[k][0] + 0.1 * g                    # Adam: 1차·2차 모멘트
            m[k][1] = 0.999 * m[k][1] + 0.001 * g * g
            p -= lr_k * (m[k][0] / (1 - 0.9 ** t)) / (np.sqrt(m[k][1] / (1 - 0.999 ** t)) + 1e-8)
        if t == 1:
            first = np.linalg.norm(scale * B @ A)                # 첫 스텝의 ‖ΔW‖
    Xv = np.random.default_rng(99).standard_normal((2000, d))
    loss = 0.5 * np.mean(np.sum((Xv @ (scale * B @ A - target).T) ** 2, axis=1))
    return first, loss

alpha = 16
for r in (16, 64, 256):
    print(r, "α/r", run(r, alpha / r), "α/√r", run(r, alpha / np.sqrt(r)))`;

const CFG_CODE = `from peft import LoraConfig

base = dict(target_modules="all-linear", lora_dropout=0.05, task_type="CAUSAL_LM")
LoraConfig(r=64, lora_alpha=16, **base)                   # 배율 16 ÷ 64 = 0.25 (랭크만 올린 설정)
LoraConfig(r=64, lora_alpha=128, **base)                  # 배율 2, 랭크 8·알파 16 때와 같다
LoraConfig(r=64, lora_alpha=16, use_rslora=True, **base)  # 배율 16 ÷ √64 = 2`;

const PLUS_CODE = `import torch
from peft import get_peft_model
from peft.optimizers import create_loraplus_optimizer

model = get_peft_model(base_model, lora_config)
optimizer = create_loraplus_optimizer(
    model=model, optimizer_cls=torch.optim.AdamW,
    lr=1e-4,                  # A에 주는 학습률(ηA). 보통 LoRA 학습률의 절반쯤으로 시작하라고 소스 주석이 적는다
    loraplus_lr_ratio=4,      # B의 학습률 = lr × 4 (ηB ÷ ηA, 1 이상)
)
# Trainer라면 optimizers=(optimizer, None)으로 넘긴다. (예상 형태, 미실행)`;

/** 본문 대응: scale → lrplus. 장난감 실험의 숫자는 ../lora-variants-and-settings.tsx 머리 주석. */
export default function Scale() {
  return (
    <>
      <section id="scale" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 배율을 어디에 맞추나: 알파÷랭크와 알파÷√랭크</h2>
        <ShortExplainer spec={LV_ALPHA_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            랭크를 바꾸면서 배율을 지키는 길은 여러 갈래다. 알파를 랭크에 비례해 같이 올릴 수도 있고(랭크의 2배로 두면 배율이 늘 2다), 알파를 고정한 채 배율이 줄어드는 것을 받아들일 수도 있다. 마지막 하나는 나누는 값을 랭크의 제곱근으로 바꾸는 것인데, 이것이 rsLoRA다.
          </p>
          <p className="leading-7">
            rsLoRA를 낸 연구는 랭크가 커질 때 학습이 안정적으로 남는 조건을 따졌다. 어댑터 출력과 거기로 거슬러 흐르는 기울기가 랭크가 커져도 같은 자릿수로 남으려면 배율이 랭크의 제곱근에 반비례해야 하고, 알파÷랭크는 그보다 가팔라서 랭크가 클수록 학습이 눌린다는 주장이다. 증명은 SGD와 랭크를 무한대로 보내는 극한에서 했으며, 실제 효과는 실험으로 확인해야 한다고 저자 스스로 적었다.
          </p>
          <p className="leading-7">
            중심 실험은 Llama 2를 OpenOrca 2만 건으로 학습하며 랭크를 4에서 2048까지 바꾼 것이다(학습률 5e-5 고정, 저자 평가). 기본 배율에서는 랭크를 키워도 손실이 거의 같거나 조금 나빴던 반면 제곱근 배율에서는 랭크를 키운 만큼 내려갔다고 곡선으로 보였다. 모델과 자료가 한 쌍이고(부록에 GPT-J 6B와 GSM8k 한 쌍이 더 있다) 표는 없어서, 여기서는 "그렇게 보고했다"까지만 옮긴다.
          </p>
          <p className="leading-7">
            이 주장이 내 설정에서도 보일까? 아주 작은 모형으로 직접 따라가 보자. 층 하나(256 × 256)에 랭크 32인 정답 변화량을 두고 B를 0에서 출발시켜 Adam으로 300스텝 학습하는 장난감이며, 알파 16과 학습률 1e-3은 설명용 (가정)이다. 아래 코드를 그대로 돌리면 표의 숫자가 나온다(이 서버의 CPU에서 numpy 2.5로 돌려 확인했다).
          </p>
        </div>
        <CodePanel title="장난감 실험: 랭크와 배율을 바꿔 가며 (numpy, 직접 돌려 확인)" code={TOY_CODE} lang="python" />
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <caption className="pb-2 text-left text-sm text-muted-foreground">
              장난감 실험 결과. 시작 손실은 1,139. 변화량은 첫 스텝의 ΔW 크기, 손실은 300스텝 뒤(시드 0~2의 범위)다.
            </caption>
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">랭크</th>
                <th className="py-2 pr-3">배율 방식</th>
                <th className="py-2 pr-3">배율</th>
                <th className="py-2 pr-3">첫 스텝 변화량</th>
                <th className="py-2">300스텝 손실</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">16</td><td className="py-2 pr-3">알파÷랭크</td><td className="py-2 pr-3">1</td><td className="py-2 pr-3">0.037</td><td className="py-2">478 ~ 518</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">64</td><td className="py-2 pr-3">알파÷랭크</td><td className="py-2 pr-3">0.25</td><td className="py-2 pr-3">0.020</td><td className="py-2">302 ~ 309</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">256</td><td className="py-2 pr-3">알파÷랭크</td><td className="py-2 pr-3">0.0625</td><td className="py-2 pr-3">0.012</td><td className="py-2">259 ~ 272</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">16</td><td className="py-2 pr-3">알파÷√랭크</td><td className="py-2 pr-3">4</td><td className="py-2 pr-3">0.149</td><td className="py-2">358 ~ 370</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">64</td><td className="py-2 pr-3">알파÷√랭크</td><td className="py-2 pr-3">2</td><td className="py-2 pr-3">0.159</td><td className="py-2">1.9 ~ 2.1</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">256</td><td className="py-2 pr-3">알파÷√랭크</td><td className="py-2 pr-3">1</td><td className="py-2 pr-3">0.190</td><td className="py-2">0.44 ~ 0.47</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            알파÷랭크에서는 랭크가 4배가 될 때마다 첫 스텝의 변화량이 약 절반으로 줄고(0.037, 0.020, 0.012), 같은 300스텝 뒤 손실은 랭크 256에서도 수백에 머문다. 제곱근 배율 쪽은 변화량이 0.15~0.19로 줄지 않으면서 손실이 랭크 64에서 2 안팎, 256에서 0.5 아래까지 내려간다. 랭크가 커질수록 배율이 얼마나 가파르게 줄어드는지가 그대로 드러난 셈이다.
          </p>
          <p className="leading-7">
            이 표가 말해 주지 않는 것도 분명하다. 배율이 클수록 빨리 배우지만 너무 크면 발산하는데, 그쪽은 재지 않았다. 학습률을 따로 훑어 알파÷랭크도 손봤다면 간격이 줄었을 수 있고(저자의 부록도 학습률을 키운 LoRA와 비교했다), 실제 모델의 손실 곡선은 이 장난감과 다르다. 장난감은 "왜 그럴 수 있는지"를 보여 줄 뿐 결과를 보증하지 않는다.
          </p>
          <p className="leading-7">
            그러면 실제 설정에는 어떻게 옮길까? PEFT에서는 아래 세 줄로 적는다. 첫 줄은 랭크만 올려 배율이 0.25로 내려간 설정이고, 나머지 두 줄은 같은 배율 2를 서로 다른 방식으로 만든다. 두 값이 우연히 같은 것은 랭크 64에서뿐이고, 랭크 256이 되면 알파를 랭크의 2배로 둔 쪽은 2, 제곱근 쪽은 1로 갈린다.
          </p>
        </div>
        <CodePanel title="랭크 64에서 배율을 정하는 세 줄 (PEFT LoraConfig 인자, 예상 형태 · 미실행)" code={CFG_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            함정이 하나 있다. 기존 설정에서 use_rslora만 켜면 같은 알파로도 배율이 √r배가 된다. 랭크 16이면 1에서 4로 뛰므로, 학습률이 이미 높게 잡혀 있었다면 손실이 튈 수 있어 알파를 √r로 나눠 낮추거나 학습률을 먼저 내려 본다. 알파와 랭크를 층마다 다르게 줄 수도 있지만(rank_pattern, alpha_pattern) 층별로 배율을 따로 따져야 하니 처음에는 쓰지 않는 편이 낫다.
          </p>
        </div>
      </section>

      <section id="lrplus" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. B만 더 빨리 키우자는 LoRA+</h2>
        <ShortExplainer spec={LV_PLUS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            A와 B에 같은 학습률을 주는 것이 당연해 보여도 둘은 처지가 다르다. B는 0에서 출발해 학습으로 자라야 하는데 A는 이미 무작위 값을 가지고 있다. LoRA+를 낸 연구는 폭이 넓은 모델이라면 B의 학습률을 A보다 큰 비율(λ)로 두어야 특징을 효율적으로 배운다고 이론으로 주장하면서, 비율 하나만 더 훑으면 되니 학습 비용은 LoRA와 같다고 말한다.
          </p>
          <p className="leading-7">
            이론은 선형 장난감 모형에서 폭이 클 때의 척도를 따진 것이라 저자 스스로 "물리학 수준의 엄밀성"이라 부르며, 상수는 구하지 못했다. 좋은 비율은 실험에서도 모델과 과제마다 달라서 Llama에서는 2배에서 4배, 어떤 초기화의 RoBERTa에서는 16배까지 나왔다.</p>
          <p className="leading-7">
            Llama-7b를 flan-v2로 학습해 MMLU로 평가한 실험에서는 같은 학습률이 최적일 때보다 약 1.3점 높았다. 반면 쉬운 과제인 MNLI에서는 같은 학습률이 거의 최적이었다(저자 평가, Llama 쪽은 시드 둘 평균).</p>
          <p className="leading-7">
            PEFT에는 이 옵티마이저를 만드는 함수가 들어 있다. 소스 주석은 비율을 1 이상으로 두라고 하고, 과제가 어려워 특징을 더 바꿔야 할수록 크게 잡되 이때 학습률은 보통 LoRA 값의 절반쯤으로 낮추라고 적는다(2026-12-25 main 소스로 확인).
          </p>
        </div>
        <CodePanel title="B의 학습률을 따로 주는 옵티마이저 (PEFT, 예상 형태 · 미실행)" code={PLUS_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            흥미롭게도 2절의 장난감에서는 이 손잡이와 배율이 같은 쪽을 만진다. 랭크 16에서 배율을 1에서 4로 올린 실행과 배율 1에 B의 학습률만 4배로 준 실행이 첫 스텝 변화량 0.149, 300스텝 손실 358까지 같았다. Adam이 기울기의 크기를 지우니 B의 몫을 키우는 두 길이 같은 궤적을 만든 것인데, 이 장난감처럼 B를 0에서 출발시키고 가중치 감쇠가 없을 때에 한한 관찰이다.
          </p>
          <p className="leading-7">
            그러니 rsLoRA 배율과 LoRA+ 비율을 한꺼번에 켜면 같은 손잡이를 두 번 돌리는 셈일 수 있다. 하나를 고른 뒤 학습률을 다시 훑고, 켠 이유를 설정 파일 옆에 적어 둔다. 비율을 16까지 올린 장난감의 손실(342)은 4일 때(358)보다 조금 나아지는 데 그쳐, 키운다고 계속 좋아지지도 않았다(시드 하나).
          </p>
          <p className="leading-7">
            읽은 범위도 밝혀 둔다. 논문 넷(rsLoRA, LoRA+, 뒤에서 볼 DoRA와 PiSSA)은 arXiv의 HTML 본문을 요약 도구로 열어 방법·실험·한계를 확인했을 뿐, 부록과 일부 뒷부분은 다 읽지 못했다. 자세한 목록은 7절에 있고, 평가를 어떻게 믿을지는 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델 합격시키기</Link>를 따른다.
          </p>
        </div>
      </section>
    </>
  );
}
