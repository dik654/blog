import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import RoleViz from "./viz/RoleViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">GPU 서버에서 CPU는 어떤 일을 할까?</h2>
      <RoleViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          GPU가 행렬을 계산하는 동안 CPU는 데이터를 읽고 전처리한다. GPU와 네트워크 카드, 저장 장치에 데이터를 보낼 통로도 필요하다. <strong>장치마다 필요한 레인 수, 메모리 대역폭, CPU의 전처리 능력, NUMA 경로와 운영비</strong>를 함께 비교한다. 코어가 많아도 장치를 제 폭으로 연결하지 못하면 GPU가 데이터를 기다릴 수 있다.
        </p>

        <p className="leading-7">
          GPU 8장과 고속 네트워크 카드(NIC) 2장, NVMe 저장 장치 4개를 한 서버에 직접 연결한다고 가정한다. 필요한 레인 수는 <strong>128 + 32 + 16 = 176레인</strong>이다. 메모리 채널 수는 대역폭과 최대 용량에 영향을 준다. NUMA 배치에 따라 데이터가 어느 소켓을 거쳐 GPU로 가는지가 달라진다.
        </p>

        <p className="leading-7">
          소켓 하나가 128레인을 제공한다면 CPU를 두 개 쓰면 될까? 두 소켓을 서로 연결하는 데 입출력 통로의 일부가 쓰이기도 한다. 장치와 메모리도 두 NUMA 영역으로 나뉜다. PCIe 스위치로 여러 장치를 묶으면 동시에 전송할 때 상위 통로를 나눠 쓴다. 보드의 실제 연결도에 작업 중 데이터가 지나는 경로를 표시해 보면 어디서 통로가 부족한지 알 수 있다.
        </p>

        <ContentBoundary article="server-cpu-lineup-comparison" />

        <p className="leading-7">
          레인 수를 계산하고 메모리 채널과 코어의 특성, 장치 배치를 살펴본다. 서버와 워크스테이션, 고성능 데스크톱의 차이는 같은 기준일에 확인한 세 제품군의 사양으로 비교한다.
        </p>

        <p className="leading-7">
          메모리 채널과 오류 정정(ECC)의 원리는 <Link to="/cs/gpu/hw-memory">메모리</Link>에서, PCIe 대역폭 계산과 장치 배치는 <Link to="/cs/gpu/gpu-interconnects">GPU 인터커넥트</Link>에서 다룬다. 여기서는 그 값을 가속기 서버의 CPU를 고르는 데 쓴다.
        </p>
      </div>

    </section>
  );
}
