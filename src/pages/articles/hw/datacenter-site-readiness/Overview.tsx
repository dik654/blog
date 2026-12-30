import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import DeliveryPathViz from "./viz/DeliveryPathViz";
import ReadinessViz from "./viz/ReadinessViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">사양서 밖에서 먼저 막히는 조건</h2>
      <ReadinessViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          가속기 서버를 주문하고 나서 일이 실제로 멈추는 곳은 대개 서버 사양서 바깥이다. 전기 회로가 이 전력을
          감당하는지, 우리 전산실에서 이 냉각 방식을 쓸 수 있는지, 바닥이 이 무게를 버티는지, 지진에 대비해
          랙을 고정해야 하는지가 거기서 갈린다.
        </p>

        <p className="leading-7">
          네 가지가 뒤늦게 불거지는 까닭은 답을 가진 사람이 서로 달라서다. 서버는 IT 조직이 고르는데 전기와
          공조, 구조의 답은 설비 쪽이 쥐고 있으니, 두 쪽이 같은 숫자를 놓고 이야기하지 않으면 장비가 도착한
          뒤에야 어긋난 것을 알게 된다.
        </p>

        <p className="leading-7">
          그렇다면 네 항목을 모두 계산할 수 있는 꼴로 바꾸면 어떨까? 항목마다 서버 쪽이 내놓는 숫자와 설비
          쪽이 요구하는 숫자를 짝지어 두면, 불일치의 대부분은 발주 전에 종이 위에서 잡힌다.
        </p>

        <ContentBoundary article="datacenter-site-readiness" />

        <p className="leading-7">
          랙 단위의 전력 분배와 장애 상태 설계, 발열량 계산의 원리는{" "}
          <Link to="/cs/gpu/hw-power-cooling">전력과 냉각</Link>의 몫이다. 여기서는 그 앞단, 곧 장비를 들이기 전에
          건물과 랙 쪽에서 확인해야 하는 물리적 조건만 다룬다.
        </p>

        <p className="leading-7">
          확인은 반입 경로에서 시작해 바닥 하중과 내진 고정, 전력, 냉각으로 넘어간다. 건물과 경로처럼 바꾸기
          어려운 조건을 먼저 닫아야, 그 범위 안에서 한 랙의 전력 밀도와 냉각 방식을 정하고 마지막에 서버 구성을
          고를 수 있기 때문이다.
        </p>
      </div>

      <h3 id="delivery-path" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        설치 장소뿐 아니라 반입 경로도 하중을 견뎌야 한다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          들여올 수 있는지는 완성품 크기가 아니라 <strong>포장된 상태</strong>로 판단한다. 하역장과 임시 보관
          구역부터 확인한 뒤, 포장 폭·높이·무게를 가장 좁은 문과 승강기, 복도의 회전 반경에 대입해 본다. 한
          구간이라도 지나지 못하면 최종 설치실이 아무리 넉넉해도 경로를 다시 짜야 한다.
        </p>
        <p className="leading-7">
          무게도 두 번 본다. 최종 위치에서 따지는 것은 rack의 정적 면하중과 점하중이지만, 옮기는 동안에는
          캐스터나 운반 장비의 작은 접지점에 무게가 몰린다. 그래서 승강기 정격, 경사로, 이중 바닥, 문턱은 이
          이동 하중으로 따로 승인받는다.
        </p>
        <p className="leading-7">
          도착해서도 끝이 아니다. 전원과 network cable, 냉각 배관이 닿아야 하고 문을 열거나 부품을 빼는 정비
          공간도 남아야 한다. single-line diagram(SLD), rack elevation, 냉각 P&amp;ID, 반입 동선을 같은 도면
          revision으로 묶는 이유인데, revision이 서로 다르면 같은 rack population을 검토했는지 알 길이 없다.
        </p>
      </div>
      <DeliveryPathViz />
      <div className="not-prose my-8">
        <CitationBlock
          source="NVIDIA DGX SuperPOD · Planning a Data Center Deployment"
          citeKey={1}
          href="https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html"
        >
          공식 설계 안내는 loading dock·liftgate, 분리된 보관 구역, 하역장부터 data hall까지의 빈 경로, 포장을
          벗길 공간과 안전한 운반 수단을 설치 전 조건으로 둔다. 여기서는 그 항목을 경로별 hold point(승인 전에는
          넘어가지 않는 중지 지점)로 묶었다.
        </CitationBlock>
      </div>
    </section>
  );
}
