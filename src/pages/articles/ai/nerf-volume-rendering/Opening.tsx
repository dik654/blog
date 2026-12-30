import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NERF_RAY_SHORT } from "./viz/ray.shorts";
import { OVERVIEW_HEAD_SHORT, QUESTION_HEAD_SHORT, DEPTH_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { RayWeightsScene } from "./viz/NerfScenes";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → question → one-ray → depth-read. 숫자는 ../nerf-volume-rendering.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 단순한 삼각형 메시에서 유리잔과 수염이 어색해지는 이유</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            방을 사진 수십 장으로 찍어 3D로 만들었더니 유리잔은 불투명한 덩어리가 되고, 고양이 수염은 사라지고, 광택 있는 책상의 반사는 평평한 색으로 굳었다고 해 보자. 사진 같은 새 시점이 필요한데 결과는 모형처럼 보인다.
          </p>
          <p className="leading-7">
            이 예에서는 메시(삼각형 면의 모음)를 거칠게 만들고 불투명한 표면의 각 점에 색 하나만 붙였다. 가느다란 수염은 놓치기 쉽고 유리잔 너머의 모습은 보이지 않는다. 보는 방향이 달라져도 한 점의 색이 그대로라 광택도 표현하기 어렵다.
          </p>
          <p className="leading-7">
            NeRF(Neural Radiance Field)는 표현을 바꿔 이 문제를 푼다. 장면을 삼각형이 아니라 위치와 방향을 넣으면 밀도와 색을 내는 함수로 저장하고, 그 함수가 사진과 맞도록 학습한다.
          </p>
          <p className="leading-7">
            읽기 전에 필요한 것은 <Link to="/cs/ai/camera-geometry-triangulation">카메라 글</Link>의 광선과 포즈이고, 망과 역전파는 <Link to="/cs/ai/neural-network">신경망</Link>과 <Link to="/cs/ai/backprop-optimization">역전파와 최적화</Link> 글이 다룬다.
          </p>
        </div>
        <ContentBoundary article="nerf-volume-rendering" />
      </section>

      <section id="question" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 질문을 바꾼다: 이 점에서 이 방향으로 보면 무슨 색이 나오나</h2>
        <ShortExplainer spec={QUESTION_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NeRF가 저장하는 함수는 5개의 입력을 받는다. 위치 (x, y, z)와 보는 방향 두 각도를 받아 그 점의 밀도 σ(빛을 얼마나 막는가)와 색 c를 내놓는다. 함수의 몸은 작은 신경망(MLP)이고 장면 한 개가 망 하나다.
          </p>
          <p className="leading-7">
            논문의 구조는 두 갈래다. 위치만 폭 256짜리 완전 연결 8층에 넣어 밀도와 256차원 특징을 얻고, 거기에 보는 방향을 붙여 폭 128짜리 층 하나를 더 거쳐 색(RGB)을 얻는다.
          </p>
          <p className="leading-7">
            밀도는 위치만 보고 색만 방향을 본다. 밀도까지 방향에 따라 달라지게 두면 사진마다 다른 모양을 지어내 억지로 맞출 수 있고 다른 시점에서 모순이 생기기 쉬우므로, 방향의 영향은 색에만 허용하는 것이 설계다. 색이 방향을 보는 덕에 광택과 반사를 담는다.
          </p>
          <p className="leading-7">
            이 함수에는 격자도 삼각형도 없다. 대신 사진에서 픽셀 색을 만드는 계산(볼륨 렌더링)이 전부 미분 가능하므로, 렌더한 픽셀과 실제 사진 픽셀의 차이를 줄이는 방향으로 망의 가중치를 고칠 수 있다.
          </p>
        </div>
      </section>

      <section id="one-ray" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 광선 하나의 색은 표본 네 개로 손으로 계산할 수 있다</h2>
        <ShortExplainer spec={NERF_RAY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            광선을 구간으로 나누고 i번째 구간의 밀도를 σᵢ, 길이를 δᵢ, 색을 cᵢ라 하면 그 구간의 불투명도는 αᵢ = 1 − exp(−σᵢ·δᵢ)이다. 빛이 그 구간까지 살아남는 비율은 Tᵢ = (1−α₁)(1−α₂)…(1−αᵢ₋₁)이고, 픽셀 색은 C = Σ Tᵢ·αᵢ·cᵢ이다.
          </p>
          <p className="leading-7">
            이 식으로 각 구간의 색을 합치는 방법을 알파 합성이라고 한다. 앞의 구간이 빛을 막은 만큼 뒤 구간의 몫 Tᵢ가 줄고, 구간의 몫 Tᵢ·αᵢ가 그 구간 색이 픽셀에 섞이는 가중치가 된다. 뒤 글의 가우시안 방식도 같은 식을 쓴다.
          </p>
          <p className="leading-7">
            숫자로 따라가 보자(설명용 가정). 광선의 2.0~4.0m를 δ = 0.5m씩 네 칸으로 나눈다. 첫째 칸은 빈 공간(σ = 0), 둘째는 옅은 파란 안개(σ = 0.4), 셋째는 빨간 벽(σ = 3.0), 넷째는 벽 뒤의 초록(σ = 5.0)이다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">표본</th>
                <th className="py-2 pr-3">σ·δ</th>
                <th className="py-2 pr-3">α</th>
                <th className="py-2 pr-3">T</th>
                <th className="py-2 pr-3">가중치 T·α</th>
                <th className="py-2">색</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-2 pr-3">1 · 2.25m</td><td className="pr-3">0</td><td className="pr-3">0</td><td className="pr-3">1</td><td className="pr-3">0</td><td>빈 공간</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2 · 2.75m</td><td className="pr-3">0.2</td><td className="pr-3">0.181</td><td className="pr-3">1</td><td className="pr-3">0.181</td><td>(0.2, 0.2, 0.8)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3 · 3.25m</td><td className="pr-3">1.5</td><td className="pr-3">0.777</td><td className="pr-3">0.819</td><td className="pr-3">0.636</td><td>(0.9, 0.1, 0.1)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4 · 3.75m</td><td className="pr-3">2.5</td><td className="pr-3">0.918</td><td className="pr-3">0.183</td><td className="pr-3">0.168</td><td>(0.1, 0.9, 0.1)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            픽셀 색은 0.181 × (0.2, 0.2, 0.8) + 0.636 × (0.9, 0.1, 0.1) + 0.168 × (0.1, 0.9, 0.1) = (0.63, 0.25, 0.23)이다. 빨간 벽이 지배하고 앞의 안개가 조금 섞인다. 가중치 합은 0.985이고 끝까지 통과한 빛 0.015는 배경색 몫이다.
          </p>
          <p className="leading-7">
            눈여겨볼 곳은 넷째 표본이다. 밀도가 가장 높은데도 앞의 안개와 벽이 이미 빛의 82%를 막아서 가중치는 0.168에 그친다. 가려짐을 따로 계산하지 않고 도달 비율 T를 곱하는 것으로 해결한다는 점이 이 식의 장점이다.
          </p>
          <p className="leading-7">
            위 그림은 이 계산을 여섯 장면으로 따라가고, 아래 3D 그림은 같은 값을 공 크기로 보여 준다.
          </p>
        </div>
        <RayWeightsScene />
      </section>

      <section id="depth-read" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 같은 가중치로 깊이도 읽어 낸다</h2>
        <ShortExplainer spec={DEPTH_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NeRF는 표면을 직접 저장하지 않는다. 깊이가 필요하면 가중치로 표본 위치의 평균을 낸다. (0.181 × 2.75 + 0.636 × 3.25 + 0.168 × 3.75) ÷ 0.985 = 3.24m다.
          </p>
          <p className="leading-7">
            평균이 벽의 위치 3.25m 근처에 오는 것은 가중치가 벽에 몰려 있기 때문이다. 안개가 짙어질수록 평균이 앞으로 끌려오므로, 이 깊이는 측정한 값이 아니라 장면이 사진에 맞도록 학습된 결과를 읽은 값이다.
          </p>
          <p className="leading-7">
            학습은 이 깊이를 따로 정답으로 받지 않는다. 사진의 색만 맞추도록 밀도를 고치는 과정에서 여러 시점의 사진이 모순 없이 설명되는 밀도 분포가 남고, 그것이 삼각측량을 암묵적으로 하는 셈이다.
          </p>
        </div>
      </section>
    </>
  );
}
