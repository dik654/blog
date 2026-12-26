import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FOURBOXES_HEAD_SHORT, MASKS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: four-boxes(상자 넷, 거리 0.1과 0.02, 공개 코드 대조) → masks(목표 넷, 칸 수, 가림 실험 표). 숫자는 ../jepa-predict-representations.tsx 머리 주석. */
export default function Boxes() {
  return (
    <>
      <section id="four-boxes" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 상자는 넷이다: 학생, 교사, 예측기, 거리</h2>
        <ShortExplainer spec={FOURBOXES_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 한 번은 이미지 한 장(또는 영상 한 조각)에서 시작한다. 이것을 칸(패치)으로 쪼개 일부를 가리면 남은 칸과 가린 칸이 생기는데, 남은 칸은 학생 인코더로, 전체는 교사 인코더로 들어간다. 두 인코더는 같은 구조이고 칸마다 표현 벡터를 하나씩 낸다.
          </p>
          <p className="leading-7">
            학생 인코더는 가리고 남은 칸만 본다. 그 표현에 가린 칸의 위치 표시를 붙여 예측기에 넣으면 예측기가 그 위치의 표현을 내놓는다. 예측기가 받는 것은 남은 칸의 표현과 빈칸의 위치뿐이고, 가려진 내용은 들어가지 않는다.
          </p>
          <p className="leading-7">
            정답은 교사 인코더가 만든다. 교사는 가리지 않은 전체를 보고 칸마다 표현을 내고, 그중 가린 위치의 표현만 골라 정답으로 쓴다. 거리 손실이 예측 표현과 정답 표현의 차이를 재서 학생 인코더와 예측기를 고친다.
          </p>
          <p className="leading-7">
            교사는 학생 가중치를 천천히 따라가는 복사본이고, 거리 손실의 기울기는 교사 쪽으로 흘러가지 않는다. 정답이 학생과 함께 움직이는데도 둘이 한 점으로 무너지지 않게 하는 장치가 이것인데, 왜 막아지는지와 다른 장치들은 <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link>에서 비교한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 거리 손실 한 번"
          question="가린 조각 둘의 예측 표현이 [0.8, 0.2], [0.5, 0.5]이고 정답 표현이 [1.0, 0.0], [0.5, 0.5]일 때 손실은 얼마인가?"
          scope="설명용 가정이다. 표현은 2차원이고 가린 조각은 둘. 두 거리(절댓값 평균, 제곱 평균)를 모두 계산한다."
          steps={[
            {
              label: "숫자별 차이",
              expression: "|0.8−1.0|, |0.2−0.0|, |0.5−0.5|, |0.5−0.5|",
              result: "0.2, 0.2, 0, 0",
              reason: "첫 조각은 두 숫자 모두 0.2 어긋났고 둘째 조각은 정확히 맞았다.",
            },
            {
              label: "절댓값 평균",
              expression: "(0.2+0.2+0+0) / 4",
              result: "0.1",
              reason: "가린 조각에서만 계산하고 숫자 네 개를 평균한다. 보이는 칸은 손실에 들어가지 않는다.",
            },
            {
              label: "제곱 평균",
              expression: "(0.04+0.04+0+0) / 4",
              result: "0.02",
              reason: "같은 차이도 제곱으로 재면 작은 어긋남은 더 작게, 큰 어긋남은 더 크게 센다.",
            },
          ]}
          conclusion="같은 예측과 정답에서 절댓값 평균은 0.1, 제곱 평균은 0.02다. 어느 쪽을 쓰느냐에 따라 큰 어긋남을 얼마나 무겁게 벌주는지가 달라진다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            원문과 공개 코드를 대조해 보면 어느 거리를 쓰는지가 글마다 다르다. 이미지용 I-JEPA의 논문은 제곱 L2 거리를 적었는데, 내려받은 공개 저장소(src/train.py의 loss_fn)는 smooth L1 손실로 계산한다. 영상용 V-JEPA와 V-JEPA 2의 논문은 L1이고, V-JEPA 2 저장소(app/vjepa/train.py)도 설정의 loss_exp가 1.0이라 절댓값 평균이다.
          </p>
          <p className="leading-7">
            그러니 손실의 이름이 아니라 코드가 실제로 무엇을 비교하는지를 봐야 한다. 두 저장소 모두 교사 표현을 칸마다 layer norm으로 정규화한 뒤 가린 위치만 골라 정답으로 쓴다. 정답의 크기를 고정해 두는 이 한 줄이 논문 본문에는 없어서, 코드를 열어야 알 수 있다.
          </p>
        </div>
        <AlgorithmBlock
          title="가리고 맞히기 한 번의 학습 (직접 쓴 의사코드)"
          input={["이미지 또는 영상 x", "남길 칸 집합 V, 가릴 칸 집합 M", "교사가 학생을 따라가는 속도 m(1에 가까운 값)"]}
          steps={[
            { code: "h = layer_norm(teacher(x))", note: "기울기 없이 전체를 본다. 칸마다 표현이 나온다." },
            { code: "h = h[M]", note: "가린 위치의 표현만 정답으로 남긴다." },
            { code: "z = predictor(student(x[V]), 위치 M)", note: "남은 칸과 빈칸 위치만 받는다. 가린 내용은 들어가지 않는다." },
            { code: "loss = mean(|z - h|)", note: "I-JEPA 코드는 smooth L1, V-JEPA 2는 L1이다." },
            { code: "student, predictor를 loss로 갱신", note: "교사에는 기울기를 보내지 않는다." },
            { code: "teacher = m * teacher + (1 - m) * student", note: "교사는 학생을 느리게 따라가는 이동 평균이다." },
          ]}
          output="갱신된 학생과 예측기, 조금 늦게 따라온 교사"
        />
        <div className={PROSE}>
          <p className="leading-7">
            I-JEPA와 V-JEPA 저장소의 라이선스는 비상업(CC BY-NC 4.0)이라 코드를 옮기지 않고 위 의사코드를 직접 썼다. V-JEPA 2 저장소는 MIT 라이선스이지만 같은 이유로 함수 이름과 줄의 뜻만 옮겼다.
          </p>
        </div>
      </section>

      <section id="masks" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 이미지에서는 무엇을 가릴까: 맥락 하나, 목표 넷</h2>
        <ShortExplainer spec={MASKS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            I-JEPA는 이미지에서 맥락 블록 하나를 남기고 목표 블록 네 개의 표현을 맞히게 한다. 논문이 적은 값은 목표 블록 하나가 면적의 15~20%에 가로세로 비율 0.75~1.5라는 것이다. 맥락 블록은 면적의 85~100%인 정사각형이며 목표와 겹친 칸은 맥락에서 뺀다는 것이다. 목표는 입력 이미지가 아니라 교사 인코더가 낸 표현 위에서 잘라 낸다.
          </p>
          <p className="leading-7">
            이 가림 규칙이 사람이 넣는 유일한 지식이다. 대조 학습이 증강의 종류와 세기로 무엇이 같은 것인지를 정했다면, 여기서는 어디를 가리느냐가 무엇을 배울지를 정한다. 저자들은 사람이 설계한 시점 증강 없이 쓸 만한 표현을 얻는다고 주장하는데, 설계의 몫이 증강에서 가리기로 옮겨 갔다고 읽는 편이 정확하다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 목표 블록이 몇 칸인가"
          question="한 변이 224픽셀인 이미지를 한 변 14픽셀 패치로 자르면 칸이 몇 개이고, 목표 블록 하나는 면적의 15~20%일 때 몇 칸인가?"
          scope="설정 파일(patch_size 14, crop_size 224)의 값을 쓴 계산이다. 소수는 반올림하지 않고 그대로 둔다."
          steps={[
            {
              label: "한 변의 칸 수",
              expression: "224 / 14",
              result: "16",
              reason: "이미지 한 변의 픽셀 수를 패치 한 변의 픽셀 수로 나눈 몫이다.",
            },
            {
              label: "전체 칸 수",
              expression: "16 · 16",
              result: "256",
              reason: "가로세로가 같아 제곱이다.",
            },
            {
              label: "목표 블록 하나",
              expression: "256 · 0.15, 256 · 0.20",
              result: "38.4칸 ~ 51.2칸",
              reason: "면적 비율을 칸 수로 바꾼 값이다. 실제 블록은 비율과 가로세로 비를 뽑아 정수 칸으로 맞춘다.",
            },
            {
              label: "목표 넷이 겹치지 않을 때",
              expression: "38.4 · 4, 51.2 · 4",
              result: "약 154칸 ~ 205칸",
              reason: "실제로는 겹칠 수 있어 합은 이보다 작을 수 있다. 맥락은 이 칸들을 뺀 나머지에서 나온다.",
            },
          ]}
          conclusion="목표 블록 하나가 38~51칸이라 눈이나 바퀴 같은 물체의 일부를 통째로 가릴 만한 크기다. 칸 하나만 가리면 이웃 칸을 보간만 해도 맞힐 수 있다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            가림 규칙을 바꿔 가며 잰 저자들의 실험이 설계의 무게를 보여 준다. 아래 값은 모두 ViT-B/16을 300 에포크 학습하고 라벨 1%만으로 선형 탐침을 올린 ImageNet 정확도(저자 평가)다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">바꾼 것</th>
                <th className="py-2 pr-3">설정</th>
                <th className="py-2">정확도(%)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">가림 방식</td><td className="py-2 pr-3">목표 여러 블록 + 넓은 맥락</td><td className="py-2">54.2</td></tr>
              <tr className="border-b"><td className="py-2 pr-3"></td><td className="py-2 pr-3">블록 하나(60%)</td><td className="py-2">20.2</td></tr>
              <tr className="border-b"><td className="py-2 pr-3"></td><td className="py-2 pr-3">무작위 칸(60%)</td><td className="py-2">17.6</td></tr>
              <tr className="border-b"><td className="py-2 pr-3"></td><td className="py-2 pr-3">사분면 하나</td><td className="py-2">15.5</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">목표 블록 개수</td><td className="py-2 pr-3">1 / 2 / 3 / 4개</td><td className="py-2">9.0 / 22.0 / 48.5 / 54.2</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">목표 블록 크기</td><td className="py-2 pr-3">면적 7.5~20% / 15~20% / 20~30%</td><td className="py-2">19.2 / 54.2 / 33.6</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">맥락 블록 크기</td><td className="py-2 pr-3">면적 40~100% / 85~100%</td><td className="py-2">31.2 / 54.2</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            읽을 점은 세 가지다. 같은 모델과 같은 데이터에서 가리는 방식만 바꿔도 정확도가 54.2에서 15.5까지 움직인다. 목표가 너무 작아도(7.5~20%) 너무 커도(20~30%) 떨어져 좋은 구간이 좁다. 논문은 이를 목표를 의미 수준이 되게 하려면 충분히 커야 하고 맥락은 공간적으로 넓게 퍼져야 한다는 말로 설명하고, 그 이상의 이론은 적지 않았다.
          </p>
          <p className="leading-7">
            한계도 있다. 표의 가림 방식은 평균 가림 비율(0.25 대 0.4)과 한 이미지당 목표 수까지 함께 달라서, 블록의 모양이 홀로 낸 효과를 따로 떼어 낸 실험이 아니다. 1% 라벨의 선형 탐침은 표현이 얼마나 곧바로 쓸 만한지를 보는 한 가지 잣대일 뿐이다.
          </p>
          <p className="leading-7">
            학습 효율에 대한 저자 주장도 같은 방식으로 읽는다. 저자들은 ViT-H/14 사전학습이 GPU 1,200시간 미만이라 같은 크기의 픽셀 복원(MAE) 학습보다 10배 넘게 효율적이라고 적었다. 선형 탐침 정확도는 I-JEPA 79.3(300 에포크), MAE 77.2(1,600 에포크)다. 에포크와 설정이 다른 비교라 정확도 차이를 가림 설계만의 효과로 읽지 않는다. 픽셀 복원 쪽의 설명은 <Link to="/cs/ai/denoising-masked-autoencoders#masking">Denoising과 Masked Autoencoder</Link>에 있다.
          </p>
        </div>
      </section>
    </>
  );
}
