import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DORA_SHORT } from "./viz/dora.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const DORA_CFG = `LoraConfig(r=16, lora_alpha=32, use_dora=True, target_modules="all-linear", task_type="CAUSAL_LM")
# 학습 뒤: model = model.merge_and_unload()   # DoRA는 추론 부담이 커서 병합을 권한다(LoraConfig 설명)`;

const PISSA_FLOW = `cfg = LoraConfig(r=16, lora_alpha=16, init_lora_weights="pissa", target_modules="all-linear")
model = get_peft_model(base, cfg)      # 이 순간 기반 층의 가중치가 '잔차'로 바뀐다(소스: pissa_init)
model.save_pretrained("init_adapter")  # 학습 전 어댑터를 따로 저장해 둔다
# ... 학습 ...
model.save_pretrained("final_adapter", path_initial_model_for_weight_conversion="init_adapter")
# final_adapter는 원래 기반 모델 위에 얹는 보통 LoRA 어댑터가 된다 (예상 형태, 미실행)`;

/** 본문 대응: direction → init. 손 계산 숫자는 ../lora-variants-and-settings.tsx 머리 주석. */
export default function Direction() {
  return (
    <>
      <section id="direction" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 크기와 방향을 따로 배운다: DoRA</h2>
        <div className={PROSE}>
          <p className="leading-7">
            DoRA는 하나의 관찰에서 출발합니다. 가중치 행렬의 열을 길이(크기)와 각도(방향)로 나눠 전체 미세조정과 LoRA가 둘을 어떻게 바꾸는지 비교했더니, LoRA는 크기가 변하는 만큼 방향도 같은 쪽으로 변했는데(상관 0.83) 전체 미세조정은 오히려 반대로 움직이는 경향이었습니다(−0.62). 한 모델(VL-BART)의 어텐션 질의·값 행렬에서 낸 분석이라 저자 평가이고, DoRA는 −0.31이었습니다.
          </p>
          <p className="leading-7">
            그래서 가중치를 열마다 크기 m과 방향 V로 쪼개 두고 방향 V에만 LoRA를 붙이며 크기는 m이라는 벡터로 따로 학습시킵니다. m은 기반 가중치의 열 길이로 시작하고 어댑터는 0에서 시작하니, LoRA처럼 처음에는 기반과 똑같이 움직입니다. 방향이 바뀐 뒤에는 열의 길이를 다시 1로 맞추고 m을 곱하므로 크기는 m만 정합니다.
          </p>
        </div>
        <ShortExplainer spec={DORA_SHORT} />
        <CalculationWalkthrough
          title="손으로 따라가는 크기와 방향"
          question="열 하나가 (3, 4)에서 (3, 5) 쪽으로 바뀌려 할 때 LoRA와 DoRA의 결과는 어떻게 다른가"
          scope="열 벡터와 업데이트 값은 설명용 (가정)입니다. DoRA의 크기 m은 아직 학습으로 바뀌지 않았다고 둡니다."
          steps={[
            { label: "처음 열", expression: "길이 √(3² + 4²)", result: "5 (방향 0.6, 0.8)", reason: "m은 이 길이 5로 시작합니다." },
            { label: "어댑터를 더한 열", expression: "(3, 4) + (0, 1)", result: "(3, 5)", reason: "LoRA는 이 값을 그대로 씁니다. 길이가 √34 ≈ 5.83으로 커집니다." },
            { label: "DoRA의 열", expression: "5 × (3, 5) ÷ 5.83", result: "(2.57, 4.29)", reason: "방향은 (3, 5)와 같고 길이는 m = 5 그대로입니다." },
            { label: "무엇이 달라졌나", expression: "길이 5.83 대 5", result: "방향 같음, 길이만 다름", reason: "LoRA에서는 방향을 바꾸면 길이가 같이 변하고, DoRA에서는 길이를 m이 따로 정합니다." },
          ]}
          conclusion="DoRA는 같은 방향 변화를 만들면서 크기를 어댑터에서 분리해 따로 학습시킬 수 있게 합니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            비용은 크기 벡터 하나입니다. 4,096 × 4,096 층에 랭크 8이면 LoRA가 65,536개이고 m이 4,096개 붙어 약 6% 늘고, 80억급 모델(선형층 일곱 종, 32층)에서 랭크 16이면 어댑터 41,943,040개에 m이 1,376,256개 더해져 약 3.3%입니다(식으로 센 값이고 모델 전체의 0.02% 안팎). 진짜 비용은 매개변수보다 계산이라 매 스텝 열 길이를 다시 구해야 합니다.</p>
          <p className="leading-7">
            그 길이 계산 때문에 메모리가 늘어나는 것을 줄이려고 저자들은 길이 항을 상수로 보고 기울기를 흘리지 않는 방식을 냈습니다. LLaMA-7B에서 학습 메모리가 37.3GB에서 28.2GB로 24.4% 줄고 평균 정확도는 78.3에서 78.1이 되었다고 보고합니다(저자 측정). PEFT 소스의 DoRA 구현도 같은 자리에서 detach를 호출합니다.
          </p>
          <p className="leading-7">
            성적은 어땠을까요. 상식 추론 여덟 과제의 평균 정확도로 LLaMA-7B가 74.7에서 78.4, LLaMA-13B가 80.5에서 81.5, LLaMA2-7B가 77.6에서 79.7, LLaMA3-8B가 80.8에서 85.2로 올랐고, 랭크를 절반으로 줄인 DoRA도 LLaMA-7B에서 77.5로 LoRA를 앞섰습니다(저자 평가, 같은 논문의 설정).</p>
          <p className="leading-7">
            랭크를 4와 8까지 내린 실험에서는 LoRA가 40% 안팎으로 무너지는 동안 DoRA는 62%와 78%를 지켰다고 하는데, 이 LoRA가 랭크마다 배율과 학습률을 다시 맞춘 것인지는 확인하지 못했습니다. 2절에서 본 대로라면 먼저 물어볼 대목입니다.</p>
          <p className="leading-7">
            그래서 이득은 낮은 랭크에서, 그리고 LoRA가 전체 미세조정을 못 따라가는 과제에서 크다고 읽는 편이 안전합니다. 저자도 전체 미세조정이 LoRA보다 낮게 나온 시각-언어 과제(LLaVA-1.5-7B)에서는 개선이 뚜렷하지 않을 수 있다고 적었습니다.</p>
          <p className="leading-7">
            PEFT 문서는 DoRA가 순수 LoRA보다 부담이 크니 추론 때는 병합하라고 권하고, 선형층과 Conv2D에만 쓸 수 있다고 적습니다. 걸리는 시간이 얼마나 느는지는 직접 재 보기 전에는 알 수 없습니다.</p>
        </div>
        <pre className={PRE}>{DORA_CFG}</pre>
      </section>

      <section id="init" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 시작점을 옮긴다: PiSSA와 초기화 변형</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기본 LoRA는 B를 0으로 시작합니다. 덕분에 학습 전 어댑터가 아무 일도 하지 않지만, A의 기울기가 B에 비례해서 첫 스텝에는 0이고 B가 먼저 자란 뒤에야 A가 움직입니다. 초기화 변형은 이 시작점을 무작위가 아니라 가중치에서 읽어 낸 방향으로 바꿔 더 빨리, 더 좋은 곳에 도착하려는 시도입니다.
          </p>
          <p className="leading-7">
            PiSSA는 가중치를 특이값 분해해서 큰 특이값 r개가 만드는 부분을 어댑터 A·B에 넣고, 나머지(잔차)는 얼려 둡니다. 둘을 합치면 원래 가중치가 되므로 처음 출력은 같습니다. 가장 큰 방향을 처음부터 학습 대상으로 삼으니 전체 미세조정에 가깝게 움직일 거라는 것이 저자의 직관이고, 논문은 이를 증명하지 않았다고 스스로 적습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="손으로 따라가는 PiSSA 분해"
          question="W가 대각 행렬 (3, 1)일 때 랭크 1의 PiSSA는 어떻게 나누나"
          scope="행렬은 설명용 (가정)입니다. 특이값은 대각 원소 3과 1이고 특이벡터는 좌표축입니다."
          steps={[
            { label: "분해", expression: "W = U·S·Vᵀ, S = (3, 1)", result: "U = V = 단위행렬", reason: "대각 행렬이라 특이벡터가 좌표축입니다." },
            { label: "어댑터에 넣는 것", expression: "A, B = √3 · (1, 0)", result: "A·B = [[3, 0], [0, 0]]", reason: "큰 특이값 3이 가리키는 방향입니다. 특이값의 제곱근씩 A와 B가 나눠 갖습니다." },
            { label: "얼리는 잔차", expression: "W − A·B", result: "[[0, 0], [0, 1]]", reason: "작은 특이값 1에 해당하는 나머지입니다." },
            { label: "합치면", expression: "잔차 + A·B", result: "[[3, 0], [0, 1]]", reason: "원래 W이므로 학습 전 출력이 같습니다." },
          ]}
          conclusion="PiSSA는 가중치가 가장 크게 움직이는 방향을 처음부터 학습 대상으로 넣고, 작은 방향은 얼려 둡니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            논문의 보고(저자 평가)는 GSM8K에서 Gemma-7B가 PiSSA 77.78 대 LoRA 74.53~75.11, LLaMA 2-7B가 53.22 대 42.85, Mistral-7B가 73.31 대 69.50이고 세 번 평균입니다. 4비트 기반에서는 큰 방향을 뺀 잔차를 양자화하니 오차가 줄어, 랭크 128에서 LLaMA 2-7B 평균 19.4%, LLaMA 3-8B 22.9% 줄었다고 합니다.</p>
          <p className="leading-7">
            저자가 열어 둔 질문은 합성곱·비전 과제, 적응형 랭크와의 결합, 이론적 설명 셋입니다.</p>
          <p className="leading-7">
            배포에서 걸리는 곳이 여기입니다. PEFT의 PiSSA 초기화는 기반 층의 가중치를 잔차로 덮어쓰기 때문에, 어댑터만 들고서 원래 기반 모델에 얹으면 맞지 않습니다. 이를 피하려고 PEFT는 학습 전에 저장해 둔 초기 어댑터와 학습 뒤 어댑터의 차이를 보통 LoRA 어댑터로 바꿔 저장하는 인자를 갖고 있습니다(PiSSA·CorDA·OLoRA 공통, save_pretrained의 docstring). 변환하면 원래 기반에 얹고 여러 어댑터를 갈아 끼울 수 있다고 적혀 있고, 알파·랭크를 층마다 다르게 준 rsLoRA와는 함께 못 쓴다는 단서가 붙습니다.</p>
        </div>
        <pre className={PRE}>{PISSA_FLOW}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            OLoRA는 같은 발상을 QR 분해로 합니다. PEFT 소스에서 확인한 흐름은 가중치를 Q·R로 나눠 A에 R의 앞 r행을, B에 Q의 앞 r열을 넣고 그 곱을 기반 가중치에서 빼는 것입니다.</p>
          <p className="leading-7">
            그 밖에 init_lora_weights 선택지에는 양자화와 함께 쓰는 loftq, 층 입력의 활성값을 분해하는 eva, 가우시안 초기화, 직교 초기화 등이 줄지어 있습니다(2026-12-25 LoraConfig 문서와 소스). 이들의 원 논문은 열어 보지 않았으니 "옵션으로 존재한다"까지만 적습니다.</p>
          <p className="leading-7">
            쓸지 말지는 6절에서 정합니다. 초기화 변형은 서빙 경로를 바꾸는 값을 치러야 하고, 학습 속도 이득이 보고된 곳(수학 문제 풀이 계열)이 내 과제와 비슷한지 확인해야 합니다. 병합 동치와 양자화 기반 위의 병합은 <Link to="/cs/ai/lora-training-and-release">LoRA 학습과 배포</Link>와 <Link to="/cs/ai/adapter-export-and-serving">어댑터 내보내기와 서빙</Link>이 다룹니다.
          </p>
        </div>
      </section>
    </>
  );
}
