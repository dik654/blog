import ShortExplainer from "@/components/viz/ShortExplainer";
import { IOMMU_MODES_SHORT } from "./viz/modes.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(modes) → 5(fault) → 6(bypass). */
export default function Modes() {
  return (
    <>
      <section id="modes" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 꺼짐, 통과, 변환: 문서마다 허용하는 범위가 다르다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            IOMMU를 쓴다고 해서 모두 같은 일을 하는 것은 아닙니다. 리눅스 sysfs 문서는 IOMMU 그룹마다 type 파일이 기본 영역의 종류를 보여 준다고 하고 값을 넷으로 적습니다. DMA는 그룹 안 장치의 모든 DMA를 변환하고, DMA-FQ는 같은데 해제한 변환을 모았다가 한꺼번에 지우는 방식이며, identity는 변환하지 않고, auto는 부팅 때 받은 종류로 되돌리라는 뜻입니다.
          </p>
          <p className="leading-7">
            그러니 상태는 IOMMU가 아예 꺼져 있어 버스 주소가 곧 물리 주소인 꺼짐, 켜져 있지만 identity라서 장치 주소와 물리 주소가 같은 통과, 장치마다 따로 변환하는 변환의 셋으로 나뉩니다. 앞의 두 상태에서는 장치가 보는 주소가 그대로 물리 주소이므로 P2P에 필요한 전제가 지켜집니다.
          </p>
        </div>
        <ShortExplainer spec={IOMMU_MODES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이제 공식 문서 셋이 이 셋에 대해 각각 무엇을 말하는지 보겠습니다. 모두 2026-12-25에 열어 읽었습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문서</th>
                <th className="py-2">적은 내용</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">CUDA 프로그래밍 가이드 (2026-10-31 갱신)</td><td className="py-2">리눅스 베어메탈에서는 IOMMU가 켜진 PCIe P2P를 지원하지 않는다. 조용한 장치 메모리 손상을 막으려면 IOMMU를 꺼야 한다. 가상 머신에서는 IOMMU를 켜고 VFIO를 쓴다.</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">GPUDirect RDMA 문서 (v13.5)</td><td className="py-2">1:1이 아닌 변환을 하는 IOMMU와는 호환되지 않으므로 끄거나 통과로 설정해야 한다.</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">NCCL 문제 해결 문서</td><td className="py-2">GPU P2P에는 변환 모드를 피하라고 하고, dmesg에 Default domain type: Translated나 IOMMU enabled가 보이면 우려스럽다고 한다.</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            세 문서가 같은 방향이지만 폭이 다릅니다. CUDA 가이드는 "꺼야 한다"고만 쓰고 통과 상태를 따로 말하지 않으며, GPUDirect RDMA 문서는 꺼짐과 통과를 모두 허용합니다. 가이드의 "꺼야 한다"가 통과까지 막는 뜻인지는 문서가 밝히지 않아서 확인하지 못했습니다. 실제로 쓰는 서버라면 쓰려는 기능의 문서와 드라이버 판을 기준으로 정하는 수밖에 없습니다.
          </p>
          <p className="leading-7">
            흔한 오해 하나를 풀어 둡니다. "IOMMU를 켜면 느려진다"는 말은 변환 모드에서 장치마다 표를 읽는 비용 이야기로 들리지만, 통과(identity)에서는 변환 자체를 하지 않습니다. 느려지는 쪽은 다음 절들에서 보듯 P2P의 지름길이 막히는 데서 오고, 반대로 "꺼도 안전하다"는 것도 아닙니다. 끄면 장치가 메모리 어디든 쓸 수 있는 처음 상태로 돌아갑니다.
          </p>
        </div>
      </section>

      <section id="fault" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 표에 없는 주소가 오면 버리고 로그에 남긴다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            변환 모드의 문지기는 표에서 찾지 못한 주소를 그냥 버립니다. 리눅스의 VT-d 폴트 처리 코드에는 사람이 읽을 로그 줄의 틀이 있어서, DMA 폴트는 읽기인지 쓰기인지, 요청한 장치 번호, 폴트가 난 주소, 이유 번호와 이유 문장을 한 줄에 적습니다(drivers/iommu/intel/dmar.c, 2026-12-25 확인).
          </p>
          <p className="leading-7">
            이유 문장 가운데 읽을 수 있었던 것은 루트 칸의 present 비트가 꺼져 있음, 컨텍스트 칸의 present 비트가 꺼져 있음, 컨텍스트 칸이 올바르지 않음, 페이지 표 칸에 쓰기 허가나 읽기 허가가 없음이었고 일부만 읽은 목록입니다. 이 틀에 맞춘 예상 형태는 아래와 같고, 실제로 출력한 줄이 아니라 소스의 틀에서 짠 예입니다.
          </p>
        </div>
        <pre className="my-4 overflow-x-auto rounded-lg border p-4 text-sm leading-6">
{`DMAR: [DMA Write NO_PASID] Request device [0000:3b:00.0] fault addr 0x... [fault reason 0x..] PTE Write access is not set`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 줄을 읽는 법은 단순합니다. 누가(3b:00.0) 어떤 방향으로(쓰기) 어느 주소에 접근하다 막혔는지(fault addr)가 앞에 있고 뒤의 문장이 표의 어느 칸에서 막혔는지를 알려 줍니다. 앞에 붙는 접두어(DMAR:)는 이번에 소스에서 확인하지 않았습니다.
          </p>
          <p className="leading-7">
            여기서 격리의 값이 보입니다. 오작동한 장치가 엉뚱한 주소에 쓰려 해도 RAM에는 닿지 않고 이런 줄이 남을 뿐이며, 그 줄이 어떤 장치가 문제인지 찾아 주는 단서입니다. 이 단서는 문지기를 지나는 패킷에만 생기고, 다음 절의 지름길을 탄 패킷은 흔적조차 남기지 않습니다.
          </p>
        </div>
      </section>

      <section id="bypass" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 스위치에서 꺾인 패킷은 문지기를 지나지 않는다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            P2P 길을 다시 떠올려 보면, NIC가 GPU 창의 주소로 쓰는 패킷을 같은 스위치가 주소만 보고 GPU 포트로 꺾습니다(앞 글). 이 패킷은 위로 올라가지 않으므로 루트 컴플렉스에 붙은 IOMMU를 지나지 않습니다. 리눅스 VFIO 문서도 ACS가 없는 브리지는 IOMMU에 닿지 않고 되돌려 보내는 것을 허용한다고 적습니다.
          </p>
          <p className="leading-7">
            NVIDIA 문서는 GPUDirect RDMA가 "모든 물리 주소가 PCI 장치들 관점에서 같다"는 전제에 서 있다고 적고, NIC에 건넨 주소는 GPU 창의 버스 주소 그대로입니다. 다만 변환 모드에서 무엇이 어떻게 깨지는지는 문서가 적지 않아서, 아래 셋은 이 글이 스스로 정리한 가능성이지 문서의 설명이 아닙니다.
          </p>
          <p className="leading-7">
            첫째, 변환 모드에서 NIC의 표에 GPU 창의 주소가 없으면 문지기가 막습니다. 둘째, 스위치가 패킷을 IOMMU까지 올리지 않고 꺾어 버리면 검사도 변환도 없이 지나갑니다. 셋째, NIC 표에서 그 숫자가 우연히 RAM의 다른 곳에 대응돼 있으면 엉뚱한 곳에 씁니다. CUDA 가이드가 조용한 손상이라는 강한 표현을 쓰는 이유가 이런 종류일 것으로 보지만 가이드가 이유를 적지는 않았습니다.
          </p>
          <p className="leading-7">
            리눅스 P2PDMA 문서에서 확인되는 사실은 다른 면입니다. PCIe 규격이 계층 영역 사이의 트랜잭션 전달을 정의하지 않아서 커널이 기본으로 막고, 같은 루트 포트 아래이거나 허용 목록의 호스트 브리지일 때만 P2P를 허용하며, 호스트 브리지에 닿은 P2P 트랜잭션은 같은 루트 포트로 되돌아 나와야 할 수 있다고 합니다. 이 문서에는 IOMMU 이야기가 없어서 위 가능성은 이 문서로 확인되지 않습니다.
          </p>
        </div>
      </section>
    </>
  );
}
