import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AxesViz from "./viz/AxesViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 break-keep text-2xl font-bold">
        같은 모델을 어디서 돌릴 수 있을까?
      </h2>
      <AxesViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          BF16으로 저장한 매개변수 700억 개의 밀집 모델(70B)을 가정한다. 요청마다 32K 문맥을 유지하고 여덟 요청을 동시에 처리한다. 평소에는 자체 데이터센터 두 곳에서 처리하고 갑자기 늘어난 요청만 클라우드로 보낸다. 이 경우 가속기를 한 줄로 세워 사양표의 가장 큰 수치만 보고 고르기 어렵다.
        </p>
        <p className="leading-7">
          자체 랙에 들일 장비라면 서버 제조사(OEM)가 파는 NVIDIA와 AMD, Intel 계열을 검토할 수 있다. 이 예에서 Google TPU와 AWS Trainium은 각각 Google Cloud와 AWS에서 빌려 쓰는 실행 환경이다. 수요가 급증할 때 쓸 후보로는 비교할 수 있지만 자체 데이터센터에 설치할 모듈과는 구하는 방법부터 다르다.
        </p>
        <p className="leading-7">
          <strong>
            어디에 배치할 수 있는지 먼저 나눈다. 같은 요청으로 메모리 용량과 응답 시간, 장치 간 통신 범위, 소프트웨어 기능과 운영비를 비교한다.
          </strong>{" "}
          최대 연산량(FLOPS)은 이 조건들을 확인한 뒤에 살펴본다.
        </p>
      </div>

      <ContentBoundary article="ai-accelerator-vendor-comparison" />

      <TermBreakdown
        title="칩과 시스템, 서비스는 따로 비교한다"
        items={[
          {
            term: "칩 비교",
            description: "고대역폭 메모리(HBM)의 용량과 대역폭, 지원하는 정밀도처럼 장치 한 개의 사양을 비교한다.",
            example: "표기 용량으로 70B 모델이 가속기 한 장에 들어갈 수 있는 후보를 먼저 추린다.",
            boundary: "칩 하나의 수치로 여러 장을 묶은 시스템의 통신과 운영 성능을 알 수 없다.",
          },
          {
            term: "시스템 비교",
            description: "가속기 여러 개와 이들을 잇는 통신망, 호스트와 네트워크 카드(NIC), 전력과 냉각 설비를 묶어 비교한다.",
            example: "HGX와 Helios, TPU 슬라이스와 Trainium UltraServer처럼 실제로 예약하거나 설치하는 단위를 확인한다.",
            boundary: "연결하는 장치 수가 다른 시스템의 합산 수치를 장치 수로 나눠 한 장의 성능으로 여겨서는 안 된다.",
          },
          {
            term: "서비스 비교",
            description: "지역별 가용 용량과 예약 방식, 가격과 데이터 위치, 지원과 장애 대응 책임까지 포함한다.",
            example: "TPU나 Trainium을 지원해도 원하는 지역과 기간에 사용할 할당량이 없으면 후보에서 뺀다.",
            boundary: "공식 문서에 있는 제품을 지금 내 계정에서 바로 확보할 수 있다는 보장은 없다.",
          },
        ]}
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          NVIDIA 제품의 세대별 차이는 <Link to="/cs/gpu/hw-gpu-comparison">GPU 비교</Link>에서, 물리적인 연결 대역폭 계산은 <Link to="/cs/gpu/gpu-interconnects">GPU 인터커넥트</Link>에서 살펴볼 수 있다. 여기서는 여러 회사 제품을 같은 작업 조건으로 비교할 때 어떤 순서로 후보를 좁히고 무엇을 직접 잴지 알아본다.
        </p>
      </div>
    </section>
  );
}
