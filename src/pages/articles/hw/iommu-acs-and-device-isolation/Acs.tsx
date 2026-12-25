import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IOMMU_GROUPS_SHORT } from "./viz/groups.shorts";
import { IOMMU_BARE_VS_VM_SHORT } from "./viz/vm.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(acs) → 8(groups) → 9(vm-vs-bare). */
export default function Acs() {
  return (
    <>
      <section id="acs" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. ACS를 켜면 지름길이 사라지고 격리가 생긴다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            지름길을 막는 장치가 ACS(Access Control Services)입니다. 스위치와 루트 포트가 갖는 확장 기능이고, 켜면 아래 포트끼리 꺾어 주던 패킷을 전부 위로 올려 IOMMU를 지나게 합니다.
          </p>
          <p className="leading-7">
            리눅스 헤더가 나열하는 제어 비트는 일곱 개로, 출처 검증, 변환 차단, P2P 요청 재지정, P2P 완료 재지정, 위쪽 전달, P2P 송출 제어, 직접 변환된 P2P입니다(pci_regs.h, 2026-12-25 확인). 비트마다 정확히 무엇을 하는지는 규격 원문을 열지 못해 적지 않습니다.
          </p>
          <p className="leading-7">
            NVIDIA 문서의 표현으로는 ACS가 모든 PCI 점대점 트래픽을 CPU 루트 컴플렉스로 되돌려 전체 이분 대역폭이 줄어 큰 성능 손실이 날 수 있고(CUDA 가이드), NCCL 문제 해결 문서는 큰 성능 저하나 멈춤까지 말합니다. 얼마나 줄어드는지는 가정을 두고 손으로 세어 볼 수 있습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · ACS가 켜졌을 때 P2P 두 건의 처리량"
          question="한 스위치 아래 GPU A, B, C, D가 있고 A에서 B로, C에서 D로 동시에 복사합니다. 스위치와 루트를 잇는 링크는 어떻게 나눠 쓰나요?"
          scope="설명용 가정입니다. 모든 링크가 한 방향 50GB/s이고 복사는 링크를 가득 채우려 한다고 단순화했습니다. 실제 값은 세대와 폭, 패킷 헤더, 스위치 내부 구조에 따라 다릅니다."
          steps={[
            {
              label: "ACS가 꺼졌을 때",
              expression: "A→B 50 + C→D 50",
              result: "합계 100GB/s",
              reason: "스위치가 안에서 꺾어 주므로 위쪽 링크를 쓰지 않고, 두 복사가 서로 방해하지 않습니다.",
            },
            {
              label: "ACS가 켜졌을 때 위쪽 링크의 부하",
              expression: "올라가는 방향: A→B 50 + C→D 50 요구 vs 링크 50",
              result: "요구 100, 용량 50",
              reason: "두 복사가 모두 루트까지 올라갔다가 내려오므로 위쪽 링크의 올라가는 방향을 같이 씁니다.",
            },
            {
              label: "나눠 갖는 몫",
              expression: "50 ÷ 2",
              result: "각 25GB/s, 합계 50GB/s",
              reason: "용량 50을 둘이 나누므로 복사 하나가 절반으로 줄고 합계도 절반입니다.",
            },
          ]}
          conclusion="가정한 구성에서 ACS를 켜면 동시 P2P 두 건의 합계가 100GB/s에서 50GB/s로 줄고, 동시에 하는 복사가 많을수록 위쪽 링크 하나로 몰려 더 나빠집니다."
          caveats={[
            "지연도 늘어나지만 이 계산에는 넣지 않았습니다. 위로 오르내리는 만큼 거리가 길어집니다.",
            "ACS를 끄는 것은 이 격리를 포기하는 일이라 가상 머신을 받는 서버에서는 선택지가 아닙니다(9절).",
          ]}
        />
      </section>

      <section id="groups" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 장치를 따로 못 떼어 내면 한 그룹에 묶인다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            리눅스는 격리할 수 있는 단위를 IOMMU 그룹이라 부릅니다. VFIO 문서는 그룹을 "시스템의 다른 모든 장치와 격리할 수 있는 장치 집합"이라 정의하고, 격리가 안 되는 예로 기능 사이에 뒷문이 있는 다기능 장치와, ACS가 없어서 IOMMU에 닿지 않고 방향을 되돌릴 수 있는 브리지를 듭니다.
          </p>
          <p className="leading-7">
            ACS가 없는 브리지 아래 장치 둘이 있다고 해 봅시다. 한 장치가 다른 장치에게 보낸 패킷이 브리지에서 꺾이면 IOMMU가 볼 수 없으니, 둘을 서로 다른 소유자(예컨대 서로 다른 가상 머신)에게 나눠 줄 수 없습니다. 그래서 커널은 둘을 한 그룹으로 묶고, 그룹은 통째로 한 소유자에게만 넘길 수 있습니다.
          </p>
          <p className="leading-7">
            지금 어느 그룹에 있는지는 readlink /sys/bus/pci/devices/장치번호/iommu_group으로 볼 수 있고, VFIO 문서의 예에서는 ../../../../kernel/iommu_groups/26이 나와 그 장치가 26번 그룹이라는 뜻입니다. 그룹 안의 장치 목록은 /sys/kernel/iommu_groups/번호/devices에 있습니다.
          </p>
        </div>
        <ShortExplainer spec={IOMMU_GROUPS_SHORT} />
      </section>

      <section id="vm-vs-bare" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 베어메탈과 가상 머신은 정반대로 설정한다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이제 처음의 두 문장이 함께 맞는 이유가 보입니다. 혼자 쓰는 베어메탈 서버는 장치를 믿는 대신 지름길이 필요하니 IOMMU를 끄거나 통과로 두고 ACS도 문서가 말하는 대로 확인합니다. 가상 머신을 받는 서버는 게스트마다 장치를 따로 떼어 줘야 해서 IOMMU와 ACS가 필수이고, NCCL 문서의 표현대로 가상 머신은 ACS가 있어야 동작하므로 ACS를 끄는 것은 선택지가 아닙니다.
          </p>
        </div>
        <ShortExplainer spec={IOMMU_BARE_VS_VM_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가상 머신 안에서도 빠르게 쓰려면 어떻게 할까요? NCCL 문서는 네트워크 어댑터에서 ATS(Address Translation Services)를 켜라고 합니다. ATS는 장치가 IOMMU에게 변환을 미리 물어 자기 쪽에 적어 두는 기능이라는 것이 일반적인 설명이고, 그러면 장치가 이미 변환된 주소로 패킷을 내서 스위치가 꺾어 줄 수 있다는 것이 문서의 취지로 읽히지만 두 연결은 문서가 한 문장으로 이어 주지 않아서 이 글의 해석입니다. 규격의 ATS 세부는 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            정리하면 선택은 이렇습니다. 여러 임차인을 받으면 가상화 쪽 규칙을 따르고, 단독 임차인이 직접 쓰는 서버라면 격리를 얼마나 내줄지를 운영 정책으로 정합니다. 어느 쪽이든 지금 상태를 정확히 아는 것이 먼저이므로, 마지막으로 확인하는 곳을 모읍니다.
          </p>
        </div>
      </section>
    </>
  );
}
