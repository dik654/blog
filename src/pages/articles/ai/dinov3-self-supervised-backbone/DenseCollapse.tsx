import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import CollapseViz from "./viz/CollapseViz";

export default function DenseCollapse() {
  return (
    <section id="dense-collapse" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">오래 학습하면 흐려지는 패치 사이 구별</h2>
      <CollapseViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          앞 절의 두 목표를 오래 돌리면 이미지 한 장을 요약하는 능력은 계속 좋아지는데, 패치마다 다른 정보를
          담는 능력은 어느 시점부터 나빠진다. 같은 물체 위의 패치와 배경 위의 패치가 점점 비슷한 벡터를 갖게
          되고, 그 위에 얹은 분할이나 깊이 head의 성능도 함께 떨어진다.
        </p>

        <p className="leading-7">
          원인은 두 목표가 요구하는 방향이 다른 데 있다. 이미지 수준 목표는 크롭이 달라도 같은 답을 내라고
          밀어붙이므로, 좁게 자른 장면과 넓게 자른 장면이 같은 분포를 내려면 위치에 따라 달라지는 성분은 지워지는
          쪽이 유리하다. 반대로 패치 수준 목표는 자리마다 다른 답을 요구한다.
        </p>

        <p className="leading-7">
          모델이 작고 학습이 짧을 때는 용량이 부족해 둘 다 적당히 맞추는 지점에 머물기 때문에 이 긴장이 잘
          드러나지 않는다. 모델과 데이터를 함께 키우면 이미지 수준 목표를 더 낮출 여지가 생기는데, 그 여지를
          패치 개별성을 희생해 채우는 해가 나타난다.
        </p>

        <p className="leading-7">
          이 현상을 어떻게 들여다보느냐가 다음 절의 설계로 이어진다. 패치 벡터를 하나씩 보는 대신 같은 이미지에서
          기준 패치 하나와 나머지 패치의 코사인 유사도를 그려 보면, 20만 스텝에는 국소적인 영역이 또렷하지만
          60만 스텝 이후에는 무관한 위치의 유사도까지 올라가며 지도가 시끄러워진다. 무너지는 것은 패치 하나의
          값보다 패치 사이의 관계와 국소성이라는 뜻이다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="왜 손실값만 보고는 이 붕괴를 알 수 없을까"
          preview="학습 손실은 계속 내려간다. 무너지는 것은 손실에 직접 들어가지 않는 패치 사이의 관계라서, dense 과제로 따로 재야 보인다."
        >
          <p className="leading-7">
            사전학습 손실 세 항 중 어느 것도 "패치들끼리 서로 얼마나 다른가"를 직접 재지 않는다. 패치 수준 목표는
            가려진 자리 각각을 teacher와 맞출 뿐이며, teacher도 같은 방향으로 함께 흘러가면 둘의 차이는 작게
            유지된다. 손실은 내려가는데 표현은 평평해질 수 있는 것이다.
          </p>
          <p className="leading-7">
            그래서 확인은 downstream에서 한다. backbone을 얼린 채 선형 분할 head만 붙여 재면 어느 시점부터 점수가
            떨어지기 시작하는데, 이 평가 방식이 뒤에서 다룰 frozen 평가 프로토콜이다.
          </p>
          <p className="leading-7">
            보고된 붕괴는 DINOv3 기술 보고서의 자기보고 관찰이며, 학습 규모와 일정이 명시된 조건에서 나온 결과다.
            모든 자기지도 학습이 같은 시점에 같은 방식으로 무너진다는 일반 법칙으로 읽으면 안 된다. 표현이 한
            점으로 모이는 다른 종류의 붕괴는{" "}
            <Link to="/cs/ai/contrastive-learning#pair-contract">대조학습</Link>에서 다루는 문제와 구분해야 한다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
