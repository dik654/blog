import ShortExplainer from "@/components/viz/ShortExplainer";
import { NERF_HIERARCHICAL_SHORT } from "./viz/hierarchical.shorts";
import { NERF_TRAIN_SHORT } from "./viz/train.shorts";
import { ENCODING_HEAD_SHORT, NUMBERS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: training → encoding → hierarchical → numbers. 숫자는 ../nerf-volume-rendering.tsx 머리 주석. */
export default function Training() {
  return (
    <>
      <section id="training" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 한 장면을 학습시키는 것이 곧 복원이다</h2>
        <ShortExplainer spec={NERF_TRAIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            입력은 포즈가 알려진 사진들이다. 한 스텝은 학습 사진에서 픽셀 4096개를 무작위로 뽑고, 픽셀마다 광선을 만들고, 앞 절의 계산으로 색을 그린 뒤, 실제 픽셀과의 제곱 오차를 역전파해 망의 가중치를 고치는 일이다.
          </p>
          <p className="leading-7">
            학습이 끝나면 가중치가 곧 장면이다. 논문 기준으로 장면 하나에 약 5MB이고, 새 시점을 그리려면 그 시점의 모든 픽셀에 대해 같은 광선 계산을 다시 돈다. 학습은 장면마다 한 번, 렌더는 시점마다 한 번이다.
          </p>
          <p className="leading-7">
            이 방식의 특징이자 한계는 데이터셋이 이 장면의 사진뿐이라는 점이다. 다 배운 망은 그 장면만 알아서, 다른 방을 찍으려면 처음부터 다시 학습해야 한다. 논문은 이를 한계로 명시했고 단일 장면 방식은 학습에 최소 12시간이 든다고 적었다.
          </p>
        </div>
      </section>

      <section id="encoding" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 좌표를 그대로 넣으면 뭉개지므로 사인과 코사인으로 펼쳐 넣는다</h2>
        <ShortExplainer spec={ENCODING_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            망에 (x, y, z)를 그대로 넣으면 학습된 장면이 뭉개진 그림이 된다. 신경망은 입력에 대해 매끄럽게 변하는 함수를 먼저 배우는 경향이 있어서, 가는 무늬처럼 빨리 변하는 세부를 좌표 몇 개에서 만들어 내지 못한다.
          </p>
          <p className="leading-7">
            해법은 좌표 p 하나를 서로 다른 주파수의 사인과 코사인 값들로 펼쳐 넣는 것이다. γ(p) = (sin(2⁰πp), cos(2⁰πp), …, sin(2^(L−1)πp), cos(2^(L−1)πp))이다.
          </p>
          <p className="leading-7">
            작은 예를 보자. p = 0.25이면 k = 0은 (sin 0.25π, cos 0.25π) = (0.707, 0.707), k = 1은 (sin 0.5π, cos 0.5π) = (1, 0), k = 2는 (sin π, cos π) = (0, −1)이다. 숫자 하나가 높은 주파수까지 서로 다른 값으로 퍼져서, 작은 위치 차이가 입력에서 크게 갈린다.
          </p>
          <p className="leading-7">
            논문 설정은 위치에 L = 10(좌표 3개 × 20 = 60차원), 방향에 L = 4(3 × 8 = 24차원)이다. 제거 실험에서 전체 모델이 PSNR 31.01일 때 위치 인코딩을 빼면 28.77, 방향 의존을 빼면 27.66으로 떨어져 둘이 가장 크게 기여했고, 계층 표본화를 빼면 30.06이었다. 주파수를 15로 늘리면 30.81이라 더 키워도 도움이 없었다.
          </p>
          <p className="leading-7">
            트랜스포머의 위치 인코딩과 같은 수법이지만 목적이 다르다. 저쪽은 순서를 알려 주고, 이쪽은 높은 주파수의 세부를 배울 수 있게 한다.
          </p>
        </div>
      </section>

      <section id="hierarchical" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 빈 곳에 표본을 낭비하지 않도록 두 번 묻는다</h2>
        <ShortExplainer spec={NERF_HIERARCHICAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            광선 위의 대부분은 빈 공간이라 고른 간격으로 많이 묻는 것은 낭비다. 먼저 64곳을 고르게 물어(coarse 망) 대략의 가중치 분포를 얻고, 가중치가 높은 곳 근처에서 128곳을 더 뽑아 다시 묻는다(fine 망).
          </p>
          <p className="leading-7">
            fine 망은 처음 64곳과 새 128곳을 합친 192곳을 받으므로, 픽셀 하나에 망 질의가 64 + 192 = 256번이다. 같은 256번을 고르게 썼을 때보다 표면 근처에 질의가 몰려 세부가 더 선명해진다.
          </p>
          <p className="leading-7">
            이것이 느린 이유이기도 하다. 픽셀 하나에 망을 256번 돌리고 그 대부분을 빈 공간에 쓰는 구조인데, 장면에 대한 지식이 가중치 전체에 퍼져 있어서 이 근처만 계산하는 방법이 없다.
          </p>
        </div>
      </section>

      <section id="numbers" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 논문이 보고한 숫자: 하루 학습, 한 장 약 30초, 5MB</h2>
        <ShortExplainer spec={NUMBERS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            다음은 논문 저자들이 보고한 값이다(저자 평가, 자체 조건). 학습은 V100 한 장에서 10만~30만 스텝에 1~2일, 렌더는 한 장에 약 30초, 저장은 망 가중치 약 5MB다. 비교 대상인 격자 방식 LLFF는 합성 장면 하나에 15GB가 넘었다.
          </p>
          <p className="leading-7">
            합성 물체 360도 장면에서 NeRF는 PSNR 31.01, SSIM 0.947, LPIPS 0.081이고 LLFF는 24.88, 0.911, 0.114, SRN은 22.26, 0.846, 0.170이다. 실사 전방 촬영 장면에서는 NeRF가 PSNR 26.50, LLFF가 24.13이지만 LPIPS는 LLFF가 0.212로 NeRF의 0.250보다 낫다.
          </p>
          <p className="leading-7">
            읽는 법을 하나 덧붙인다. 같은 표에서 모든 지표가 NeRF 쪽이 좋은 것은 아니므로 한 숫자로 우열을 정하지 않는다. 이 수치는 2020년 논문의 조건이고, 이후 방식들이 학습 시간을 크게 줄였다는 점은 뒤 글에서 다룬다.
          </p>
          <p className="leading-7">
            800×800 한 장을 그리면 광선이 64만 개이고 광선당 질의가 256번이라 망 질의가 약 1.6억 번이다(이 곱셈은 이 글의 계산이고, 논문이 보고한 30초가 어느 해상도 기준인지는 확인하지 못했다).
          </p>
        </div>
      </section>
    </>
  );
}
