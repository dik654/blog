import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAUSSIAN_PIECE_SHORT } from "./viz/piece.shorts";
import ShapeViz from "./viz/ShapeViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → piece(59개 숫자) → shape(크기·회전·색). 숫자는 ../gaussian-splatting.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. NeRF만큼 예쁘고 삼각형만큼 빠른 방법은 없을까요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            스마트폰으로 찍은 방 사진 수백 장을 웹 페이지에서 마우스로 돌려 보고 싶다고 해 봅시다. 화면은 초당 수십 장 넘게 바뀌어야 하고, 모델을 만드는 데 며칠이 걸려서도 안 됩니다.
          </p>
          <p className="leading-7">
            이 글을 읽기 전에 <Link to="/cs/ai/nerf-volume-rendering">NeRF 글</Link>의 합성식(한 광선 위의 색을 앞에서 뒤로 쌓는 식)을 한 번 보면 좋습니다. 여기서는 그 식을 다시 유도하지 않고, 같은 식을 훨씬 싸게 쓰는 방법을 다룹니다.
          </p>
          <p className="leading-7">
            NeRF는 장면을 신경망 하나에 담고 픽셀마다 광선을 쏴서 공간을 더듬습니다. 화질은 좋지만 빈 공간까지 묻고 다니는 데 시간이 들어, 가장 좋은 설정은 한 장을 그리는 데 십수 초가 걸립니다. 삼각형 메시는 반대로 매우 빠르지만 사진에서 곧바로 얻기 어렵습니다.
          </p>
          <p className="leading-7">
            3D 가우시안 스플래팅은 이 둘 사이를 노린 방식으로, 원 논문 저자들이 2023년에 제안했습니다. 장면을 함수가 아니라 <b>반투명한 타원체의 목록</b>으로 저장하고, 그리는 쪽에서는 광선을 쏘지 않고 타원체를 화면에 던져 붙입니다(splat은 물감을 튀겨 붙인다는 뜻입니다).
          </p>
          <p className="leading-7">
            왜 이것이 되는지는 두 이유로 요약됩니다. 타원체를 앞에서 뒤로 겹치는 식이 NeRF의 합성식과 같은 모양이라 사진과 비교해 조각의 값을 경사 하강으로 고칠 수 있고, 조각이 있는 곳만 계산하므로 GPU가 원래 잘하는 래스터화(도형을 화면에 칠하는 일)에 맞습니다.
          </p>
        </div>
        <ShortExplainer spec={GAUSSIAN_PIECE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 끝 장면이 이 글의 긴장입니다. 조각 하나가 59개 숫자라 장면 하나가 수백 MB가 되고, 그 많은 조각을 매 프레임 정렬하고 합성해야 합니다. 뒤 절들은 그 비용을 어떻게 줄이는지 순서대로 따라갑니다.
          </p>
          <p className="leading-7">
            카메라 위치를 SfM이 이미 구해 놓았다고 가정합니다. 사진에서 카메라 자리를 되찾는 과정은 <Link to="/cs/ai/camera-geometry-triangulation">카메라 글</Link>이 다룹니다.
          </p>
        </div>
        <ContentBoundary article="gaussian-splatting" />
      </section>

      <section id="piece" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 조각 하나가 가진 59개 숫자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            조각 하나는 3차원 가우시안입니다. 가운데가 진하고 가장자리로 갈수록 부드럽게 옅어지는 반투명 타원체라고 생각하면 됩니다. 장면은 이런 조각 수십만에서 수백만 개의 목록입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">값</th>
                <th className="py-2 pr-3">개수</th>
                <th className="py-2">뜻</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">위치 μ</td><td className="py-2 pr-3">3</td><td className="py-2">타원체의 중심</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">크기 s</td><td className="py-2 pr-3">3</td><td className="py-2">세 축 방향의 퍼짐</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">회전 q</td><td className="py-2 pr-3">4</td><td className="py-2">축의 방향(쿼터니언, 회전을 숫자 4개로 적는 방법)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">불투명도 o</td><td className="py-2 pr-3">1</td><td className="py-2">가운데에서 빛을 막는 정도(0~1)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">색 계수</td><td className="py-2 pr-3">48</td><td className="py-2">구면 조화 계수 16개 × 빨강·초록·파랑</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            합하면 3 + 3 + 4 + 1 + 48 = 59개이고, 32비트 실수로 쓰면 59 × 4 = 236바이트입니다. 조각이 300만 개면 236 × 3,000,000 = 708,000,000바이트로 약 700MB입니다.
          </p>
          <p className="leading-7">
            원 논문이 보고한 큰 장면의 저장 크기 734MB와 같은 자릿수입니다. 이 가운데 48/59, 약 81%가 색 계수라서 파일이 큰 이유의 대부분은 색입니다. 뒤에서 이 크기를 줄이려는 시도들을 다시 만납니다.
          </p>
        </div>
      </section>

      <section id="shape" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 모양은 크기 3개와 회전 4개로, 색은 계수 48개로 적습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            타원체의 모양은 3×3 공분산 행렬 Σ가 정합니다. 그런데 Σ의 9개 값을 그대로 경사 하강으로 고치면 도중에 퍼짐이 음수인, 타원체가 될 수 없는 행렬이 나올 수 있습니다.
          </p>
          <p className="leading-7">
            그래서 Σ = R·S·Sᵀ·Rᵀ로 나눠 적습니다. S는 세 퍼짐을 대각선에 둔 행렬이고 R은 회전 행렬이며, 학습하는 것은 크기 3개와 회전 4개입니다. 어떤 값이 되어도 S·Sᵀ가 0 이상이라 Σ가 항상 쓸 수 있는 모양으로 남습니다.
          </p>
          <p className="leading-7">
            이 쪼갬 덕분에 하나의 식으로 점, 선, 면을 모두 흉내 냅니다. 퍼짐이 (0.30, 0.10, 0.02)m면 한 축이 얇은 원반이라 벽 한 조각을 가우시안 하나로 덮습니다. 논문이 이방성(anisotropic, 방향마다 퍼짐이 다름)을 강조하는 까닭입니다.
          </p>
        </div>
        <ShapeViz />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 마지막 두 장면이 계산입니다. 1.2m × 0.6m 벽을 한 조각이 ±1σ 범위 2σ × 2σ를 덮는다고 보고 채우면, 공(σ = 0.06m)은 0.12m 네모라 10 × 5 = 50개이고 원반(σ = 0.30, 0.10)은 0.6m × 0.2m라 2 × 3 = 6개입니다. 같은 벽에 8배 넘는 차이입니다.
          </p>
          <p className="leading-7">
            색도 한 값이 아닙니다. 같은 지점이 보는 방향에 따라 다른 색으로 보이는 광택을 적으려고 구면 조화(SH, 방향마다 달라지는 값을 적는 방법)를 씁니다. 방향의 푸리에 급수라고 생각하면 되고, 0차는 방향과 무관한 기본색(계수 1개), 1차 3개, 2차 5개, 3차 7개로 합 16개이며 세 색 채널이라 48개입니다.
          </p>
          <p className="leading-7">
            NeRF가 신경망에 시선 방향을 넣어 얻던 효과를 조각마다 계수 48개로 대신하는 셈입니다. 차수가 높을수록 방향에 따른 변화가 날카로워지는 대신 저장 크기가 곧바로 늘어납니다.
          </p>
        </div>
      </section>
    </>
  );
}
