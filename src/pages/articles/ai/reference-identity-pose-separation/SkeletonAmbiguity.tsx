import SkeletonDepthViz from "./viz/SkeletonDepthViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function SkeletonAmbiguity() {
  return (
    <section id="skeleton-ambiguity" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">후면 뷰가 안 나오면 정체성 쪽만 의심하지 않습니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          자세를 강제하는 신호로 관절 위치를 쓰는 방법이 있습니다. ControlNet 논문은 사전학습된 텍스트-이미지 확산 모델에 공간 조건을 붙이는 구조를 제안하고 에지, 깊이, 분할, 사람 자세 등으로 시험했다고 밝힙니다. Animate Anyone도 자세 쪽 장치로 pose guider를 둡니다.
        </p>
        <p className="leading-7">
          후면 요청에서도 얼굴이 정면으로 나온다면 두 후보가 있습니다. 정체성 주입이 정면 얼굴을 밀어 넣는다는 가설과, 자세 신호가 방향을 표현하지 못한다는 가설입니다. 둘은 서로 배타적이지 않아서 각각 따로 꺼 봐야 가려집니다.
        </p>
        <p className="leading-7">
          방향 표현이 안 될 수 있다는 후보는 기하에서 나옵니다. 2차원 관절 좌표는 깊이를 담지 않으므로 앞에서 본 몸과 뒤에서 본 몸이 비슷한 좌표를 만들 수 있고, 좌우 라벨의 차이만 남습니다. 이 글이 연 자료가 이 모호성을 직접 다루지는 않아서 가설로 두고 아래 설계로 확인합니다.
        </p>
      </div>
      <SkeletonDepthViz />
      <div className={PROSE}>
      </div>
      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">직접 재야 하는 것: 두 후보를 따로 끄기</h3>
        <p className="leading-7">
          네 실행을 같은 시드로 비교합니다. 정체성 주입 끄기, 자세 신호의 얼굴 지점 빼기, 둘 다 켜기, 둘 다 끄고 문구만 쓰기입니다. 후면 요청에서 정면 얼굴이 나오는 비율을 각 실행에서 세면 원인이 가려집니다.
        </p>
        <p className="leading-7">
          한 가지 함정이 있습니다. 자세 신호의 기여를 격리하려고 프롬프트에서 시점 표현을 일부러 빼는 설계가 흔한데, 그 조건에서 나온 한계를 실제 파이프라인의 한계로 읽으면 안 됩니다. 실제 구성이라면 방향을 말해 주는 문구도 함께 쓰기 때문입니다. 격리 실험과 실제 구성 실험을 따로 표시해야 합니다.
        </p>
        <p className="leading-7">
          후면 판정은 얼굴 검출 실패까지 포함해 읽어야 합니다. 뒤통수만 보이는 프레임에서 얼굴이 검출되지 않는 것은 성공 신호일 수 있습니다. 검출 실패와 낮은 유사도를 구분해 읽는 법은 계측기 검증 글이 소유합니다.
        </p>
      </div>
    </section>
  );
}
