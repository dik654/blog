import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FEEDFORWARD_GAUSSIAN_SHORT } from "./viz/gaussian-head.shorts";
import { MONODEPTH_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: mono-depth(한 장의 깊이) → gaussians(픽셀당 가우시안, 정답 3D 없이 학습, 한 장에서 가까운 시점). 값은 각 논문 초록과 저장소 README(2026-12-24 확인). */
export default function Splats() {
  return (
    <>
      <section id="mono-depth" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 사진 한 장의 깊이: 상대 깊이와 미터 깊이는 다르다</h2>
        <ShortExplainer spec={MONODEPTH_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사진 한 장만으로는 깊이가 기하학적으로 정해지지 않지만 사람은 한쪽 눈으로도 대략 안다. 원근, 익숙한 물체의 크기, 가려짐 같은 단서 덕분이고, 단안 깊이 추정 모델은 그 단서를 대량의 데이터로 배운다.
          </p>
          <p className="leading-7">
            먼저 출력의 종류를 가려야 한다. 상대 깊이는 어느 것이 더 먼지만 맞고 알 수 없는 배율과 오프셋이 걸려 있어 그대로는 3D 점으로 올릴 수 없다. 미터 깊이는 단위가 미터이지만 초점 거리를 알거나 함께 추정해야 한다.
          </p>
          <p className="leading-7">
            Depth Anything V2의 논문은 세 실천을 제안한다(2026-12-24 초록 확인). 라벨이 붙은 실사 이미지를 모두 합성 이미지로 바꾸고, 교사 모델의 용량을 키우고, 대량의 실사 이미지에 교사가 붙인 가짜 정답으로 학생 모델을 학습시킨다.
          </p>
          <p className="leading-7">
            공개된 모델은 상대 깊이용이며 크기가 2,480만, 9,750만, 3억 3,530만, 13억 파라미터다(저장소 README, 2026-12-24 확인). 라이선스는 가장 작은 모델만 Apache-2.0이고 나머지는 CC-BY-NC-4.0이라 크기에 따라 상업 이용 가능 여부가 갈린다.
          </p>
          <p className="leading-7">
            한계는 추정이지 측정이 아니라는 점이다. 낯선 장면에서도 그럴듯해 보이는 값을 내서 틀려도 알아차리기 어렵고, 영상에 프레임마다 돌리면 깊이가 깜빡이며, 유리나 거울은 유리면과 비친 상 중 무엇이 정답인지부터 모호하다.
          </p>
        </div>
      </section>

      <section id="gaussians" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 가우시안을 바로 낸다: 픽셀 하나에 가우시안 하나</h2>
        <ShortExplainer spec={FEEDFORWARD_GAUSSIAN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            <Link to="/cs/ai/gaussian-splatting">가우시안 스플래팅</Link>은 장면마다 수십 분을 최적화한다. 사진 몇 장을 넣으면 가우시안 묶음이 바로 나오는 망을 미리 학습해 둘 수는 없을까?
          </p>
          <p className="leading-7">
            이 계열의 공통 구조는 입력 사진의 픽셀마다 가우시안 하나(또는 몇 개)를 예측하는 것이다. 픽셀이 정하는 광선 위 어디에 놓을지(깊이)와 크기, 회전, 불투명도, 색을 망이 낸다. 깊이 d인 픽셀 (u, v)의 3D 위치는 X = (u − cx)·d/f, Y = (v − cy)·d/f, Z = d로 정해진다.
          </p>
          <p className="leading-7">
            학습에는 정답 3D가 필요 없다. 예측한 가우시안을 다른 시점에서 렌더해 그 시점의 실제 프레임과 비교하면 되기 때문이다. 영상 데이터에서 한 프레임은 입력으로, 다른 프레임은 정답으로 쓴다.
          </p>
          <p className="leading-7">
            pixelSplat은 사진 두 장에서 이 일을 한 초기 방법이다. 저자들은 가우시안의 위치를 직접 회귀하면 희소하고 국소적인 표현이 갖는 지역 최소에 갇힌다고 보고, 3D 위의 밀도 높은 확률 분포를 예측해 거기서 평균 위치를 뽑는다. 광선마다 트랜스포머를 돌리던 기존 방법보다 렌더가 2.5자릿수(약 300배) 빠르다고 보고한다(초록 확인).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 픽셀마다 하나면 몇 개가 되나"
          question="사진 8장을 512×512로 넣으면 가우시안은 몇 개이고, 가우시안 스플래팅 글의 300만 개와 어떻게 다를까?"
          scope="설명용 가정이다. 픽셀마다 정확히 하나를 내고 겹침을 합치지 않는다고 둔다."
          steps={[
            { label: "사진 한 장", expression: "512 × 512", result: "262,144개", reason: "픽셀 수가 곧 가우시안 수다." },
            { label: "여덟 장", expression: "262,144 × 8", result: "2,097,152개", reason: "한 번의 순전파가 약 210만 개를 한꺼번에 낸다." },
            { label: "저장 크기", expression: "2,097,152 × 236바이트", result: "약 495MB", reason: "조각 하나 59개 값을 32비트로 쓸 때의 가우시안 스플래팅 글 계산을 그대로 적용했다." },
            { label: "겹침", expression: "여덟 장이 같은 벽을 봄", result: "중복이 쌓임", reason: "여러 장이 겹쳐 본 곳은 가우시안이 겹쳐 쌓이므로 필요보다 많은 조각이 생긴다." },
          ]}
          conclusion="픽셀마다 하나면 사진 8장에서 약 210만 개, 약 495MB이고 겹쳐 본 곳은 중복이 쌓인다."
          caveats={["실제 방법은 겹침을 합치거나 해상도를 줄인다. 이 글은 그 세부를 직접 열어 확인하지 못했다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            사진 한 장에서 바로 내는 방법도 있다. SHARP는 사진 한 장에서 3D 가우시안의 값을 한 번의 순전파로 회귀하는 방법이며 표준 GPU에서 1초 미만에 끝나고 결과가 미터 단위의 절대 축척을 갖는다(2026-12-24 초록 확인). 이전 최고 방식보다 LPIPS를 25~34%, DISTS를 21~43% 줄였다는 저자 보고도 있다.
          </p>
          <p className="leading-7">
            읽을 때 조심할 점은 용도다. 초록이 말하는 결과물은 가까운 시점에서 본 사실적인 화면이고, 사진에 없던 곳을 만들어 내는 것이 목적이라는 말은 초록에 없다. 안 보이던 곳을 지어내는 생성형 방법과는 구별해서 읽어야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
