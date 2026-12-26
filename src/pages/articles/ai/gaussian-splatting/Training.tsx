import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAUSSIAN_DENSITY_SHORT } from "./viz/density.shorts";
import { GAUSSIAN_NUMBERS_SHORT } from "./viz/numbers.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: density(조각 수를 바꾸는 규칙) → numbers(41분·134FPS·734MB 읽기). 값은 원 논문 표와 본문(2026-12-24 확인). */
export default function Training() {
  return (
    <>
      <section id="density" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 조각이 모자란 곳은 위치 경사가 알려 준다</h2>
        <ShortExplainer spec={GAUSSIAN_DENSITY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한 학습 스텝은 사진 한 장을 골라 그 카메라로 전체 조각을 그리고, 진짜 사진과 비교해(손실 = 0.8 × L1 + 0.2 × 구조 유사도 항) 역전파로 모든 조각의 위치·크기·회전·불투명도·색 계수를 고치는 일이다. 논문 기준으로 3만 스텝을 돈다.
          </p>
          <p className="leading-7">
            시작은 SfM이 낸 성긴 점마다 작은 공 모양 조각 하나다. 이것만으로는 장면을 못 채우므로 학습 중에 조각 수를 바꾸는 규칙이 함께 돈다. 논문의 설정은 100스텝마다 점검하는 것이다.
          </p>
          <p className="leading-7">
            신호는 조각의 화면 위치에 대한 경사의 평균 크기다. 여기가 안 맞으니 옮기고 싶다는 힘이 계속 큰 조각이 임계 0.0002를 넘으면 그 근처에 조각이 모자란 것이다. 작은 조각이면 복제해서 경사 방향으로 옮기고, 큰 조각이면 둘로 쪼개 크기를 1.6으로 나눈다.
          </p>
          <p className="leading-7">
            줄이는 규칙도 있다. 불투명도가 거의 0이거나 지나치게 큰 조각은 지운다. 3000스텝마다 모든 불투명도를 0 근처로 내리면 필요한 조각은 학습이 다시 불투명하게 되돌리고 쓸모없는 조각은 투명한 채 남아 지워지므로, 카메라 가까이 떠다니는 조각을 치우는 청소 역할을 한다.
          </p>
          <p className="leading-7">
            색도 처음부터 다 열지 않는다. 0차 계수만으로 시작해 1000스텝마다 한 차수씩 연다. 관측된 각도가 적은 곳에서 높은 차수를 처음부터 풀면 기본색이 엉뚱해지기 때문이라고 논문이 설명한다.
          </p>
          <p className="leading-7">
            이 규칙은 손으로 정한 것이라 초기 점의 질에 민감하다. 합성 물체 장면에서는 SfM 점 없이 무작위 10만 개로 시작해도 됐지만, 실사 장면에서 무작위로 시작하면 배경이 주로 나빠지고 떠다니는 조각이 늘었다고 논문의 제거 실험이 보고한다.
          </p>
        </div>
      </section>

      <section id="numbers" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 41분, 134 FPS, 734MB를 읽는 법</h2>
        <ShortExplainer spec={GAUSSIAN_NUMBERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            원 논문의 Mip-NeRF 360 데이터 표(전부 GPU 한 장, 시험 사진은 8장마다 한 장)에서 몇 줄을 옮긴다. 표의 수치는 저자들이 보고한 값이고 같은 줄 안의 비교만 조건이 같다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">PSNR</th>
                <th className="py-2 pr-3">학습</th>
                <th className="py-2 pr-3">FPS</th>
                <th className="py-2">저장</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">Mip-NeRF 360</td><td className="py-2 pr-3">27.69</td><td className="py-2 pr-3">48시간</td><td className="py-2 pr-3">0.06</td><td className="py-2">8.6MB</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Instant-NGP (Big)</td><td className="py-2 pr-3">25.59</td><td className="py-2 pr-3">7분 30초</td><td className="py-2 pr-3">9.43</td><td className="py-2">48MB</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">가우시안 7천 스텝</td><td className="py-2 pr-3">25.60</td><td className="py-2 pr-3">6분 25초</td><td className="py-2 pr-3">160</td><td className="py-2">523MB</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">가우시안 3만 스텝</td><td className="py-2 pr-3">27.21</td><td className="py-2 pr-3">41분 33초</td><td className="py-2 pr-3">134</td><td className="py-2">734MB</td></tr>
            </tbody>
          </table>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 표에서 배율 읽기"
          question="가장 좋은 NeRF와 3만 스텝 가우시안은 학습, 렌더, 저장에서 각각 몇 배 차이일까?"
          scope="위 표의 값을 그대로 쓰는 나눗셈이다. 조건이 같은 GPU 한 장 비교는 논문 표의 서술이고, 이 글이 새로 측정한 값이 아니다."
          steps={[
            { label: "학습 시간", expression: "48시간 = 2,880분, 2,880 ÷ 41.55", result: "약 69배", reason: "41분 33초를 41.55분으로 바꿨다." },
            { label: "렌더 속도", expression: "134 ÷ 0.06", result: "약 2,200배", reason: "0.06 FPS는 한 장에 약 16초, 134 FPS는 약 7.5ms다." },
            { label: "저장 크기", expression: "734 ÷ 8.6", result: "약 85배", reason: "조각 목록이 신경망 가중치보다 훨씬 크다." },
            { label: "화질", expression: "27.69 − 27.21", result: "PSNR 0.48 낮음", reason: "SSIM과 LPIPS 같은 다른 지표는 이 글에서 확인하지 못했다." },
          ]}
          conclusion="화질은 비슷하고 학습은 약 70배, 렌더는 약 2,000배 빠르며, 대가로 저장이 약 85배 크다."
          caveats={["Mip-NeRF 360은 가장 느리고 좋은 설정이라 비교 대상으로 극단적이다. Instant-NGP(Big)와 비교하면 학습은 약 5.5배 길지만 PSNR이 1.6 높고 렌더가 약 14배 빠르다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            왜 실시간이 되는지는 다섯 이유로 정리된다. 빈 공간을 묻지 않고, 픽셀마다 신경망을 돌리지 않으며(색은 계수 48개의 다항식 계산), 정렬을 화면 전체에 한 번만 하고, 누적 불투명도가 차면 멈추고, 마지막으로 삼각형 대신 타원을 칠하는 일이라 GPU가 원래 잘하는 래스터화와 모양이 같다.
          </p>
          <p className="leading-7">
            이 표에는 보이지 않는 비용도 있다. 학습 중 GPU 메모리는 큰 장면에서 최대 20GB를 넘을 수 있다고 논문이 한계 절에 적었고, 공식 저장소는 논문 화질로 학습하려면 24GB VRAM을 권한다고 하는데 이 후자는 이번에 다시 열어 확인하지 못했다.
          </p>
        </div>
      </section>
    </>
  );
}
