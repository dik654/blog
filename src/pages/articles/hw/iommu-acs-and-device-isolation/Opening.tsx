import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IOMMU_GATE_SHORT } from "./viz/gate.shorts";
import { IOMMU_TABLE_SHORT } from "./viz/table.shorts";
import { IOMMU_WALK_SHORT } from "./viz/walk.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(per-device-table) → 3(walk). 숫자는 ../iommu-acs-and-device-isolation.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. IOMMU는 켜야 할까 꺼야 할까</h2>
        <ShortExplainer spec={IOMMU_GATE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버에서 NIC와 GPU가 직접 주고받게 하려고 문서를 뒤지다 보면 NVIDIA의 CUDA 프로그래밍 가이드에서 뜻밖의 문장을 만난다(2026-10-31 갱신본, 2026-12-25에 읽음). 리눅스 베어메탈에서는 IOMMU가 켜진 PCIe P2P 전송을 CUDA와 드라이버가 지원하지 않으며, 조용한 장치 메모리 손상을 막으려면 IOMMU를 꺼야 한다는 내용이다.
          </p>
          <p className="leading-7">
            그런데 같은 절의 바로 다음 문장은 정반대여서, 가상 머신에서는 IOMMU를 켜고 VFIO로 장치를 통째로 넘기라고 한다. 한 문서가 한 장치를 두고 켜라고도 끄라고도 하는데, 둘 다 맞으려면 IOMMU가 무슨 일을 하는지 알아야 한다.
          </p>
          <p className="leading-7">
            앞 글에서 본 것은 장치가 스스로 메모리를 읽고 쓰는 DMA였다(<Link to="/cs/gpu/pcie-bar-mmio-dma">BAR와 MMIO, DMA</Link>). 이번에는 그 패킷에 실린 주소를 누가 검사하고 바꿔 주느냐를 묻는다. 장치가 쓰는 세 번째 주소(<Link to="/cs/gpu/device-addresses-and-pinning">주소 글</Link>)와 주소를 보고 패킷을 꺾는 스위치(<Link to="/cs/gpu/pcie-packets-and-links">패킷 글</Link>)가 여기서 만나는 셈이다.
          </p>
          <p className="leading-7">
            위 그림에서 붙들 것은 하나다. 격리하려면 장치가 낸 패킷이 전부 문지기를 지나야 하는데, P2P는 바로 그 문지기를 거치지 않는 지름길이라서 빠른 것이다. 둘을 한꺼번에 가질 수는 없으니 베어메탈과 가상 머신의 선택도 갈릴 수밖에.
          </p>
          <p className="leading-7">
            운영 중인 서버의 격리를 푸는 절차는 싣지 않는다. 지금 어떤 상태인지 알아보는 곳까지만 다루며, 끄는 방법이 필요하면 그것을 적어 둔 NCCL 문서를 보면 된다.
          </p>
        </div>
        <ContentBoundary article="iommu-acs-and-device-isolation" />
      </section>

      <section id="per-device-table" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 숫자 주소가 장치마다 다른 곳을 가리킨다</h2>
        <ShortExplainer spec={IOMMU_TABLE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            장치가 아무 주소에나 쓸 수 있다면 고장 난 장치 하나가 메모리 전체를 망가뜨린다. 리눅스 VFIO 문서도 장치에게 시스템 메모리 읽기·쓰기를 허용하는 것이 시스템 무결성에 가장 큰 위험이라고 적으면서, 요즘 시스템은 DMA와 인터럽트를 다시 매핑해 장치를 서로, 그리고 임의의 메모리 접근으로부터 떼어 놓는다고 설명한다.
          </p>
          <p className="leading-7">
            원리는 CPU의 MMU와 같다. MMU가 프로세스마다 페이지 표를 두듯 IOMMU는 장치(또는 장치 묶음)마다 표를 두고, 패킷이 오면 요청자 번호로 표를 골라 패킷의 주소(IOVA, 장치가 보는 주소)를 물리 주소로 바꾼다.
          </p>
          <p className="leading-7">
            표에 없는 주소라면 막고 기록을 남긴다. 커널 DMA 문서가 든 예는 장치 주소 Z가 물리 주소 Y로 번역되는 모양인데, 앞 글에서 버스 주소와 물리 주소가 같지 않다고 한 까닭이 바로 이것이다.
          </p>
          <p className="leading-7">
            표가 장치마다 따로이니 NIC의 0x1000과 다른 장치의 0x1000이 서로 다른 페이지를 가리킬 수 있고, 그래서 한 장치는 다른 장치의 버퍼를 건드리지 못한다. 게스트가 아는 물리 주소는 진짜가 아니므로, 가상 머신에 장치를 통째로 넘기는 일도 이 표가 있어야 성립한다.
          </p>
          <p className="leading-7">
            그렇다면 표 하나를 뒤질 때 무엇을 읽을까? 리눅스 소스에 있는 구조를 따라 변환 한 번을 손으로 밟아 보자.
          </p>
        </div>
      </section>

      <section id="walk" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 주소 하나를 바꾸려고 표를 여섯 번 읽는다</h2>
        <ShortExplainer spec={IOMMU_WALK_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            NIC 3b:00.0이 장치 주소 0xFFE01000에 쓰면 IOMMU는 어떤 표를 어떤 순서로 읽을까?
          </p>
          <p className="leading-7">
            리눅스의 인텔 VT-d 코드에서 확인한 구조는 이렇다(2026-12-25 소스 확인). 버스 번호로 루트 표를 찾고, 그 칸이 가리키는 컨텍스트 표는 장치·기능 번호로 찾는데, 컨텍스트 칸에는 이 장치가 속한 영역의 페이지 표 뿌리와 주소 폭이 들어 있다.
          </p>
          <p className="leading-7">
            같은 헤더에 4단계(48비트)와 5단계(57비트)에 해당하는 상수가 있고 VT-d는 호스트 페이지 크기와 상관없이 4KiB 페이지를 쓰므로 여기서는 4단계로 센다. 규격 원문은 열지 못해서, 이 구조의 세부는 소스에서 읽은 만큼만 적었다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 장치 주소 0xFFE01000 변환 한 번"
          question="요청자 3b:00.0이 장치 주소 0xFFE01000에 쓸 때 IOMMU가 읽는 표 칸과 메모리 읽기 횟수는 얼마일까?"
          scope="설명용 가정이다. 4단계 표(48비트), 4KiB 페이지, 레거시 모드를 두고 표 칸을 한 번 읽는 데 메모리 100ns가 든다고 놓았으며, 중간 단계 캐시와 큰 페이지는 계산에서 뺐다. 스케일러블 모드에서는 devfn 인덱스가 조정된다(소스 확인)."
          steps={[
            {
              label: "요청자 번호 나누기",
              expression: "3b:00.0 → 버스 0x3b, devfn 0x00",
              result: "버스 0x3b, devfn 0",
              reason: "표를 고르는 열쇠는 패킷 헤더의 요청자 번호라서, 같은 NIC라도 번호가 달라지면 다른 표를 쓴다.",
            },
            {
              label: "루트 표와 컨텍스트 표",
              expression: "root_entry[0x3b] → context[0x00]",
              result: "메모리 읽기 2번",
              reason: "루트 칸에서 컨텍스트 표를 찾은 뒤, 그 표의 devfn 칸에서 이 장치의 페이지 표 뿌리를 얻는다.",
            },
            {
              label: "주소를 9비트씩 자르기",
              expression: "0xFFE01000 → 오프셋 0x000, 인덱스 1, 511, 3, 0(아래 단계부터)",
              result: "인덱스 1 · 511 · 3 · 0",
              reason: "아래 12비트는 페이지 안 위치이고 나머지를 9비트씩 자른다. 0xFFE01000 ÷ 4096 = 0xFFE01을 512로 나눈 나머지 1이 마지막 단계의 인덱스이며, 몫 0x7FF의 나머지 511이 그 위, 다시 몫 3이 그 위, 마지막 0이 맨 위 단계다.",
            },
            {
              label: "네 단계 내려가기",
              expression: "표[0] → 표[3] → 표[511] → 표[1]",
              result: "메모리 읽기 4번",
              reason: "마지막 칸의 물리 페이지 번호에 아래 12비트 0x000을 붙이면 물리 주소가 된다. 도중에 비어 있는 칸을 만나면 변환이 아니라 막힘이다.",
            },
            {
              label: "캐시에 없을 때의 총 비용",
              expression: "(2 + 4) × 100ns",
              result: "600ns",
              reason: "처음 보는 주소라면 표를 여섯 번 읽어야 한다. 자주 쓰는 변환은 IOMMU 안의 캐시(IOTLB)에 남겨 두는 것이 일반적인 설계인데, 그 세부는 원문으로 확인하지 못했다.",
            },
            {
              label: "캐시에 있을 때",
              expression: "IOTLB 적중",
              result: "추가 읽기 0번",
              reason: "같은 페이지를 되풀이해 쓰는 큰 전송은 대부분 적중이어서 변환 비용이 거의 보이지 않으며, 등록한 버퍼가 아주 넓게 흩어져 있을 때에야 비용이 드러난다.",
            },
          ]}
          conclusion="캐시에 없으면 루트, 컨텍스트, 네 단계를 합쳐 표를 여섯 번 읽으니 가정한 100ns로 600ns가 들고, 캐시에 있으면 추가 읽기가 없다."
          caveats={[
            "여섯 번과 600ns는 중간 단계 캐시와 큰 페이지를 무시한 값이라 실제로는 더 적게 든다.",
            "표에서 비어 있는 칸을 만나면 무슨 일이 생기는지는 5절에서 다룬다.",
          ]}
        />
      </section>
    </>
  );
}
