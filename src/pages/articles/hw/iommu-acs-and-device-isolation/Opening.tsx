import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IOMMU_GATE_SHORT } from "./viz/gate.shorts";
import { IOMMU_WALK_SHORT } from "./viz/walk.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(per-device-table) → 3(walk). 숫자는 ../iommu-acs-and-device-isolation.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. IOMMU는 켜야 할까 꺼야 할까</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버에서 NIC와 GPU가 직접 주고받게 하려고 문서를 뒤지다 보면 NVIDIA의 CUDA 프로그래밍 가이드에서 이런 문장을 만납니다(2026-10-31 갱신본, 2026-12-25에 읽음). 리눅스 베어메탈에서는 IOMMU가 켜진 PCIe P2P 전송을 CUDA와 드라이버가 지원하지 않으며, 조용한 장치 메모리 손상을 막으려면 IOMMU를 꺼야 한다는 내용입니다.
          </p>
          <p className="leading-7">
            그런데 같은 절의 다음 문장은 정반대입니다. 가상 머신에서는 IOMMU를 켜고 VFIO로 장치를 통째로 넘기라고 합니다. 한 문서가 한 장치에 대해 켜라고도 끄라고도 하니, 둘 다 맞으려면 IOMMU가 하는 일을 알아야 합니다.
          </p>
          <p className="leading-7">
            앞 글에서 장치가 스스로 메모리에 읽고 쓰는 DMA를 봤습니다(<Link to="/cs/gpu/pcie-bar-mmio-dma">BAR와 MMIO, DMA</Link>). 그 패킷에 실린 주소를 누가 검사하고 바꿔 주느냐가 이번 질문이고, 장치가 쓰는 세 번째 주소는 <Link to="/cs/gpu/device-addresses-and-pinning">주소 글</Link>에서, 스위치가 주소를 보고 패킷을 꺾는 일은 <Link to="/cs/gpu/pcie-packets-and-links">패킷 글</Link>에서 이미 봤으니 둘이 여기서 만나는 셈입니다.
          </p>
        </div>
        <ShortExplainer spec={IOMMU_GATE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 한 가지입니다. 격리하려면 장치가 낸 패킷이 전부 문지기를 지나야 하는데, P2P가 빠른 이유는 바로 문지기를 거치지 않는 지름길이기 때문이죠. 둘을 한꺼번에 가질 수 없어서 베어메탈과 가상 머신의 선택이 갈립니다.
          </p>
          <p className="leading-7">
            운영 중인 서버의 격리를 푸는 절차는 싣지 않습니다. 지금 어떤 상태인지 알아보는 곳까지만 쓰고, 끄는 방법은 NCCL 문서가 적고 있으니 거기를 보시면 됩니다.
          </p>
        </div>
        <ContentBoundary article="iommu-acs-and-device-isolation" />
      </section>

      <section id="per-device-table" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 숫자 주소가 장치마다 다른 곳을 가리킨다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            장치가 아무 주소에나 쓸 수 있다면 고장 난 장치 하나가 메모리 전체를 망가뜨립니다. 리눅스 VFIO 문서도 장치에게 시스템 메모리 읽기·쓰기를 허용하는 것이 시스템 무결성에 가장 큰 위험이라고 적고, 요즘 시스템은 DMA와 인터럽트를 다시 매핑해 장치를 서로, 그리고 임의의 메모리 접근으로부터 떼어 놓는다고 설명합니다.
          </p>
          <p className="leading-7">
            원리는 CPU의 MMU와 같습니다. MMU가 프로세스마다 페이지 표를 두듯 IOMMU는 장치(또는 장치 묶음)마다 표를 두고, 패킷이 오면 요청자 번호로 표를 골라 패킷의 주소(IOVA, 장치가 보는 주소)를 물리 주소로 바꿉니다. 표에 없는 주소면 막고 기록을 남깁니다. 커널 DMA 문서의 예로는 장치 주소 Z가 물리 주소 Y로 번역되는 모양이고, 앞 글에서 버스 주소와 물리 주소가 같지 않다고 한 까닭이 이것입니다.
          </p>
          <p className="leading-7">
            표가 장치마다 따로라서 NIC의 0x1000과 다른 장치의 0x1000이 서로 다른 페이지를 가리킬 수 있고, 그래서 한 장치가 다른 장치의 버퍼를 건드릴 수 없게 됩니다. 가상 머신에 장치를 통째로 넘기는 일도 이 표가 있어야 성립하는데, 게스트가 아는 물리 주소가 진짜가 아니기 때문입니다.
          </p>
          <p className="leading-7">
            그럼 표 하나를 뒤지는 데 무엇을 읽을까요? 리눅스 소스에 있는 구조로 변환 한 번을 손으로 따라가 보겠습니다.
          </p>
        </div>
      </section>

      <section id="walk" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 주소 하나를 바꾸려고 표를 여섯 번 읽는다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            NIC 3b:00.0이 장치 주소 0xFFE01000에 쓰면 IOMMU는 어떤 표를 어떤 순서로 읽을까요?
          </p>
          <p className="leading-7">
            리눅스의 인텔 VT-d 코드에서 확인한 구조는 이렇습니다(2026-12-25 소스 확인). 루트 표는 버스 번호로 찾고, 그 칸이 가리키는 컨텍스트 표는 장치·기능 번호로 찾으며, 컨텍스트 칸에 이 장치가 속한 영역의 페이지 표 뿌리와 주소 폭이 들어 있습니다. 같은 헤더에 4단계(48비트)와 5단계(57비트)에 해당하는 상수가 있고 VT-d는 호스트 페이지 크기와 상관없이 4KiB 페이지를 쓰므로 여기서는 4단계로 셉니다. 규격 원문은 열지 못해서 이 구조의 세부는 소스에서 읽은 만큼만 적었습니다.
          </p>
        </div>
        <ShortExplainer spec={IOMMU_WALK_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 장치 주소 0xFFE01000 변환 한 번"
          question="요청자 3b:00.0이 장치 주소 0xFFE01000에 쓸 때 IOMMU가 읽는 표 칸과 메모리 읽기 횟수는 얼마인가요?"
          scope="설명용 가정입니다. 4단계 표(48비트), 4KiB 페이지, 레거시 모드를 가정했고 표 칸 한 번 읽기를 메모리 100ns로 놓았습니다. 중간 단계 캐시와 큰 페이지는 계산에서 뺐습니다. 스케일러블 모드에서는 devfn 인덱스가 조정됩니다(소스 확인)."
          steps={[
            {
              label: "요청자 번호 나누기",
              expression: "3b:00.0 → 버스 0x3b, devfn 0x00",
              result: "버스 0x3b, devfn 0",
              reason: "패킷 헤더의 요청자 번호가 표를 고르는 열쇠입니다. 같은 NIC라도 번호가 달라지면 다른 표를 씁니다.",
            },
            {
              label: "루트 표와 컨텍스트 표",
              expression: "root_entry[0x3b] → context[0x00]",
              result: "메모리 읽기 2번",
              reason: "루트 칸에서 컨텍스트 표를 찾고, 그 표의 devfn 칸에서 이 장치의 페이지 표 뿌리를 얻습니다.",
            },
            {
              label: "주소를 9비트씩 자르기",
              expression: "0xFFE01000 → 오프셋 0x000, 인덱스 1, 511, 3, 0(아래 단계부터)",
              result: "인덱스 1 · 511 · 3 · 0",
              reason: "아래 12비트가 페이지 안 위치이고 나머지를 9비트씩 자릅니다. 0xFFE01000 ÷ 4096 = 0xFFE01이고, 이를 512로 나눈 나머지 1이 마지막 단계, 몫 0x7FF의 나머지 511이 그 위 단계, 다시 몫 3이 그 위, 마지막 0이 맨 위 단계입니다.",
            },
            {
              label: "네 단계 내려가기",
              expression: "표[0] → 표[3] → 표[511] → 표[1]",
              result: "메모리 읽기 4번",
              reason: "마지막 칸에 물리 페이지 번호가 있고 거기에 아래 12비트 0x000을 붙이면 물리 주소입니다. 도중에 비어 있는 칸을 만나면 변환이 아니라 막힘입니다.",
            },
            {
              label: "캐시에 없을 때의 총 비용",
              expression: "(2 + 4) × 100ns",
              result: "600ns",
              reason: "처음 보는 주소는 표를 여섯 번 읽습니다. 자주 쓰는 변환은 IOMMU 안의 캐시(IOTLB)에 남겨 둔다는 것이 일반적인 설계인데, 이 글에서는 그 세부를 원문으로 확인하지 못했습니다.",
            },
            {
              label: "캐시에 있을 때",
              expression: "IOTLB 적중",
              result: "추가 읽기 0번",
              reason: "같은 페이지를 되풀이해서 쓰는 큰 전송은 대부분 적중이라 변환 비용이 거의 보이지 않고, 등록한 버퍼가 아주 넓게 흩어져 있을 때 비용이 드러납니다.",
            },
          ]}
          conclusion="캐시에 없으면 표를 여섯 번(루트, 컨텍스트, 네 단계) 읽어 가정한 100ns로 600ns가 들고, 캐시에 있으면 추가 읽기가 없습니다."
          caveats={[
            "여섯 번과 600ns는 중간 단계 캐시와 큰 페이지를 무시한 값이라 실제로는 더 적게 듭니다.",
            "표에서 비어 있는 칸을 만났을 때의 일은 5절에서 봅니다.",
          ]}
        />
      </section>
    </>
  );
}
