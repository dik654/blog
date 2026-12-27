import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import TierViz from "./viz/TierViz";
import TwoSocketLaneViz from "./viz/TwoSocketLaneViz";

export default function ProductTiers() {
  return (
    <section id="product-tiers" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">서버와 워크스테이션, 데스크톱의 장치 연결은 어떻게 다를까?</h2>
      <TwoSocketLaneViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          같은 제조사의 서버용, 워크스테이션용, 고성능 데스크톱용 CPU는 코어 수가 겹치기도 한다. 소켓 수와 실제로 쓸 수 있는 레인 수, 메모리 채널 수, 원격 관리와 부품 이중화 지원 여부에 따라 장비의 용도와 가격이 달라진다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          서버용 CPU는 소켓 하나 또는 둘을 쓰는 보드에 장착할 수 있다. 예를 들어 EPYC 9005는 소켓 하나에서 PCIe 5.0을 최대 128레인까지 제공하고 메모리 채널은 12개다. 소켓이 둘이면 CPU끼리 통신하는 xGMI가 같은 물리적 통로를 쓰므로 256레인을 모두 외부 장치에 쓸 수는 없다. 공식 설계 문서에 따르면 일반적인 4링크 구성은 두 소켓을 합쳐 128레인, 3링크 구성은 최대 160레인을 외부 PCIe 장치에 쓸 수 있다.
        </p>

        <p className="leading-7">
          워크스테이션도 소켓 하나로 서버에 가까운 입출력 성능을 낼 수 있다. Threadripper PRO 9000 WX와 WRX90 조합은 사용 가능한 144레인 중 최대 128레인이 PCIe 5.0이고 메모리는 8채널이다. 섀시 하나에 여러 GPU를 넣기 유리한 구성이다. 이중 전원, 핫스왑과 원격 관리 제어기(BMC)를 지원하는지는 실제 보드와 섀시 사양에서 확인한다.
        </p>

        <p className="leading-7">
          같은 sTR5 소켓을 쓰는 Threadripper 9000과 TRX50 조합은 사용 가능한 레인이 88개다. 그중 최대 80개가 PCIe 5.0이고 메모리는 4채널이다. PRO와 WRX90 조합보다 장치와 메모리에 쓸 통로가 적다. 일반 AM5 데스크톱은 이보다도 적다. CPU와 칩셋, 보드의 조합을 함께 봐야 한다.
        </p>
      </div>

      <TierViz />

      <TermBreakdown
        title="제품군을 가르는 플랫폼 기능"
        description="코어 수가 비슷한 제품군도 소켓과 연결, 관리 기능이 다르다."
        items={[
          {
            term: "소켓 확장",
            description: "한 보드에 소켓을 여럿 둘 수 있는지 본다. 소켓이 늘면 각 CPU가 제공하는 레인과 채널의 합도 늘어난다.",
            example: "두 소켓을 검토한 이유는 장치 연결에 쓸 레인이 모자랐기 때문이다.",
            boundary: "소켓 사이 연결에 쓸 레인을 빼고 장치와 메모리 배치도 다시 정해야 한다.",
          },
          {
            term: "레인과 채널 수",
            description: "연결할 장치 수와 메모리 대역폭, 최대 용량에 영향을 준다.",
            example: "같은 브랜드 안에서도 제품군에 따라 레인 수가 절반 이하로 줄기도 한다.",
            boundary: "세대에 따라 값이 바뀌므로 사양을 확인한 날짜도 기록한다.",
          },
          {
            term: "관리와 이중화",
            description: "원격 관리 제어기, 이중 전원과 핫스왑 부품의 지원 여부다.",
            example: "무인 운영이 가능한지, 장애에 얼마나 빨리 대응할 수 있는지가 달라진다.",
            boundary: "실제 보드와 섀시에서 지원하는 기능을 확인한다.",
          },
          {
            term: "메모리 정정 지원",
            description: "오류를 바로잡는 메모리 모듈을 쓸 수 있는지 본다.",
            example: "장시간 학습할 때 드러나지 않는 비트 오류를 줄인다.",
            boundary: "선택 사항인지 필수인지 제품군에 따라 다르므로 보드 문서도 확인한다.",
          },
        ]}
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          두 장비의 운영 조건은 <Link to="/cs/gpu/hw-server-vs-desktop">서버와 데스크톱</Link>에서 비교한다. CPU 제품군을 고를 때도 그 조건을 바탕으로 레인 수와 채널 수, 관리 기능을 확인한다.
        </p>
      </div>
    </section>
  );
}
