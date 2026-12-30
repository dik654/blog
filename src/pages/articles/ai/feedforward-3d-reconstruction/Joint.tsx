import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FEEDFORWARD_ALTERNATING_SHORT } from "./viz/alternating.shorts";
import { REFINE_HEAD_SHORT, SCALING_HEAD_SHORT, VARIANTS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: alternating(번갈아 어텐션) → refine(고전 조정을 얹기) → scaling(장수와 비용) → variants(기준 프레임·미터·구조 덜기). 값은 VGGT 논문(2026-12-24 확인) 표와 초록. */
export default function Joint() {
  return (
    <>
      <section id="alternating" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 전부 한 번에: 프레임 안 어텐션과 전체 어텐션을 번갈아 쌓는다</h2>
        <ShortExplainer spec={FEEDFORWARD_ALTERNATING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            VGGT는 사진 한 장에서 수백 장까지를 한 번에 받아 카메라와 깊이, 점 지도를 모두 내는 큰 트랜스포머다. 이 글의 선행인 <Link to="/cs/ai/vision-transformer">비전 트랜스포머</Link>처럼 사진을 패치 토큰으로 자르는 데서 출발하며, 3D를 위한 전용 구조는 거의 넣지 않았다고 논문이 말한다.
          </p>
          <p className="leading-7">
            유일한 장치는 어텐션을 두 종류로 번갈아 쌓은 것이다. 프레임 안 층은 한 사진의 토큰끼리만 보고, 전체 층은 모든 사진의 모든 토큰이 서로 본다. 어텐션이 무엇을 보는지(<Link to="/cs/ai/attention-theory">어텐션 이론</Link>)만 알면 따라갈 수 있는 구조다.
          </p>
          <p className="leading-7">
            논문의 설정(2026-12-24 확인)은 이렇다. 사진마다 카메라 토큰 하나와 레지스터 토큰 넷을 붙이고, 첫째 사진에는 따로 학습하는 토큰 묶음을 써서 모델이 어느 카메라가 기준인지 알아보게 한다. 층은 24쌍이고 전체 약 12억 파라미터다.
          </p>
          <p className="leading-7">
            학습에는 A100 64장으로 9일이 들었고 입력은 긴 변 최대 518픽셀로 줄인다. 3D 지식은 구조에서 오지 않고 정답 3D가 있는 데이터에서 오기 때문에, 학습 데이터에 없는 종류(어안, 파노라마)에는 약하다는 한계가 따른다.
          </p>
          <p className="leading-7">
            흥미로운 관찰이 하나 있다. 점 지도 헤드를 그대로 쓰는 것보다 깊이 헤드와 카메라 헤드가 낸 값을 조합해 점을 만드는 쪽이 더 정확했다고 저자들이 보고한다(ETH3D에서 Chamfer 거리 0.677 대 0.709, 낮을수록 좋음). 복잡한 일을 단순한 하위 문제들로 쪼개 주면 망이 더 잘 배운다는 설명이다.
          </p>
        </div>
      </section>

      <section id="refine" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 0.2초의 결과에 고전 조정을 얹으면 85에서 93이 된다</h2>
        <ShortExplainer spec={REFINE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            논문 표(저자 보고, GPU 한 장)가 이 글의 핵심 수치다. 숫자는 카메라 자세가 30도 이내로 맞는 비율을 곡선 면적으로 센 정확도(AUC@30)이며 클수록 좋다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">RealEstate10K</th>
                <th className="py-2 pr-3">CO3Dv2</th>
                <th className="py-2">시간</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">고전 매칭 + SfM</td><td className="py-2 pr-3">45.2</td><td className="py-2 pr-3">25.3</td><td className="py-2">약 15초</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">DUSt3R</td><td className="py-2 pr-3">67.7</td><td className="py-2 pr-3">76.7</td><td className="py-2">약 7초</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">MASt3R</td><td className="py-2 pr-3">76.4</td><td className="py-2 pr-3">81.8</td><td className="py-2">약 9초</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">VGGT(순전파만)</td><td className="py-2 pr-3">85.3</td><td className="py-2 pr-3">88.2</td><td className="py-2">약 0.2초</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">VGGT + 번들 조정</td><td className="py-2 pr-3">93.5</td><td className="py-2 pr-3">91.8</td><td className="py-2">약 1.8초</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            두 데이터셋 모두 VGGT 순전파만 쓴 줄의 점수가 앞 세 줄보다 높고, 걸린 시간은 약 0.2초로 더 짧다. 순전파 결과를 초깃값으로 삼아 번들 조정까지 하면 RealEstate10K에서 85.3이 93.5로 8.2점 오르고, 시간은 약 1.8초로 9배가 된다.
          </p>
          <p className="leading-7">
            이 표가 알려 주는 것은 학습된 모델이 고전 기하를 지운 것이 아니라 고전 최적화와 합쳐졌다는 점이다. 모델은 매칭과 초기 추정이라는 취약한 앞부분을 대신하고, 마지막 정밀한 조정은 여전히 기하학 최적화가 맡는다.
          </p>
          <p className="leading-7">
            다만 이 표의 평가 조건은 저자들이 정한 것이다. 학습에 쓰지 않은 RealEstate10K의 점수는 순전파만 썼을 때 CO3Dv2보다 낮지만(85.3 대 88.2), 번들 조정 뒤에는 더 높다(93.5 대 91.8). 다른 종류의 장면에서도 같은 순위가 나올지는 이 표만으로 알 수 없다.
          </p>
        </div>
      </section>

      <section id="scaling" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 장수가 늘면 비용이 가파르게 는다: LLM의 문맥 길이와 같은 모양</h2>
        <ShortExplainer spec={SCALING_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            전체 어텐션에서는 모든 사진의 토큰이 서로를 본다. 사진마다 토큰 수가 같다면 사진 장수에 비례해 문맥이 길어진다. 논문이 336×518 입력으로 H100 한 장에서 잰 표를 보면 시간과 메모리가 어떻게 자라는지 읽을 수 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 장수에 따른 시간과 메모리"
          question="사진을 10장에서 100장으로 늘리면 토큰 수, 시간, 메모리는 각각 몇 배가 될까?"
          scope="논문 표의 값(1장 0.04초·1.88GB, 10장 0.14초·3.63GB, 50장 1.04초·11.41GB, 100장 3.12초·21.15GB, 200장 8.75초·40.63GB)과 이 글의 토큰 계산이다. 패치 크기 14는 이 글의 가정이며 몸통만 잰 값이다."
          steps={[
            {
              label: "사진당 토큰",
              expression: "(336 ÷ 14) × (518 ÷ 14) = 24 × 37",
              result: "888토큰",
              reason: "패치 크기 14를 가정하면 한 장이 888개의 패치 토큰이다. 카메라·레지스터 토큰은 따로 더해진다.",
            },
            {
              label: "전체 어텐션의 패치 토큰 수",
              expression: "100 × 888",
              result: "88,800토큰",
              reason: "전체 어텐션에 들어가는 패치 토큰만 세면 100장에 88,800개, 10장에 8,880개다.",
            },
            {
              label: "시간 배율",
              expression: "3.12 ÷ 0.14",
              result: "약 22배",
              reason: "토큰은 10배인데 시간은 22배다. 어텐션 비용이 토큰 수의 제곱이라 선형(10배)보다 가파르고 완전한 제곱(100배)보다는 덜 가파르다.",
            },
            {
              label: "메모리 배율",
              expression: "21.15 ÷ 3.63, 장당 (21.15 − 1.88) ÷ 99",
              result: "약 5.8배, 장당 약 0.195GB",
              reason: "200장에서도 (40.63 − 1.88) ÷ 199 ≈ 0.195GB라 메모리는 장수에 거의 선형으로 자란다.",
            },
          ]}
          conclusion="10장에서 100장으로 가면 토큰 10배, 시간 약 22배, 메모리 약 5.8배이고, 시간이 장수보다 가파르게 는다."
          caveats={[
            "토큰 수는 패치 크기 14를 가정한 계산이다. 시간 22배는 어텐션 외 부분이 선형이라 섞인 값이다.",
            "메모리가 선형에 가까운 이유는 이 글이 확인하지 못했다. 어텐션 점수 행렬을 통째로 저장하지 않는 구현의 영향일 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 모양은 LLM 서빙에서 익숙하다. 문맥이 길어질수록 어텐션 시간이 가파르게 늘고, 과거 토큰의 키·값을 쥐고 있어야 하는 메모리가 문맥에 비례해 자란다. 사진 수백 장을 한 번에 넣는 방식이 문맥 길이의 한도에 부딪히는 이유가 여기에 있다.
          </p>
          <p className="leading-7">
            긴 영상을 다루려는 시도들이 이어지는 것으로 알려져 있지만, 이 글은 그 방법들을 직접 열어 확인하지 못했으므로 다루지 않는다. 같은 문제를 푸는 LLM 쪽의 답은 <Link to="/cs/ai/kv-cache-tiering-offload-vs-recompute">KV 캐시를 옮길지 다시 계산할지</Link>의 글에 있다.
          </p>
        </div>
      </section>

      <section id="variants" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 기준 사진을 없애고, 미터 단위를 얻고, 구조를 더 덜어낸다</h2>
        <ShortExplainer spec={VARIANTS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            VGGT 뒤로 세 방향의 개선이 나왔고 모두 저자 주장이다(2026-12-24에 각 초록을 열어 확인). 첫째는 기준 사진 문제다. 첫 사진을 기준으로 삼으면 어느 사진이 첫째인지에 따라 결과가 흔들린다.
          </p>
          <p className="leading-7">
            π³는 입력 사진의 순서를 바꾸면 사진별 출력도 같은 순서로 바뀌는 구조(순열 등변)로 만들어 고정된 기준 사진을 없앴고, 사진마다 자기 카메라 기준의 점 지도와 서로에 대한 자세를 낸다. 저자들은 자세 추정, 단안·영상 깊이, 점 지도에서 최고 수준이라고 보고한다.
          </p>
          <p className="leading-7">
            둘째는 단위다. MapAnything은 사진 한 장 이상에 더해 내부 값, 포즈, 깊이를 있으면 선택적으로 받고, 깊이 지도·광선 지도·포즈·미터 축척 계수를 한 번에 낸다. 축척 계수가 사진마다의 국소 복원을 미터 단위의 하나로 잇는다.
          </p>
          <p className="leading-7">
            셋째는 구조를 더 덜어내는 것이다. Depth Anything 3는 일반 DINO 트랜스포머 하나와 깊이·광선 하나의 예측 목표만으로 충분하다고 주장하고, 자체 벤치마크에서 VGGT보다 카메라 자세 평균 44.3%, 기하 정확도 25.1% 높다고 보고한다.
          </p>
          <p className="leading-7">
            이 수치는 저자들이 만든 벤치마크에서 저자들이 낸 값이라 독립 재현이 아니다. 조사 노트에 적혀 있던 값(35.7%, 23.6%)과 오늘 열어 본 초록의 값이 달랐으므로, 이 글은 2026-12-24 초록의 값만 적고 순위를 단정하지 않는다.
          </p>
        </div>
      </section>
    </>
  );
}
