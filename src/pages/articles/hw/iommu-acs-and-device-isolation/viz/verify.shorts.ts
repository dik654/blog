import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: verify(10절). NCCL 문제 해결 문서의 확인 순서. 이 서버에서는 실행하지 않은 예상 형태다. */
const BOOT: ShortNode = { id: "boot", label: "부팅 옵션", role: "/proc/cmdline", x: C[0], y: R[0], tone: "base" };
const DMESG: ShortNode = { id: "dmesg", label: "dmesg", role: "Translated인가", x: C[1], y: R[0], tone: "accent" };
const ACS: ShortNode = { id: "acs", label: "ACSCtl", role: "SrcValid+인가", x: C[1], y: R[1], tone: "accent" };
const GROUP: ShortNode = { id: "group", label: "그룹 type", role: "identity·DMA", x: C[1], y: R[2], tone: "accent" };
const TOPO: ShortNode = { id: "topo", label: "topo -p2p p", role: "GPU 쌍의 상태", x: C[0], y: R[2], tone: "accent" };
const NOTE: ShortNode = { id: "note", label: "따로 확인", role: "OK여도 부족", x: C[0], y: R[3], tone: "warn" };
const NOW: ShortNode = { id: "now", label: "지금 상태", role: "검사인가 꺾임인가", x: C[0], y: R[1], tone: "muted" };

export const IOMMU_VERIFY_SHORT: ShortExplainerSpec = {
  id: "iommu-verify",
  tag: "IOMMU와 ACS",
  question: "지금 상태는 어디서 볼까?",
  scenes: [
    {
      label: "커널",
      title: "부팅 옵션과 dmesg부터 본다",
      subtitle: "커널이 IOMMU를 어떻게 잡았나",
      diagram: { nodes: [NOW, BOOT, DMESG], edges: [{ from: "boot", to: "dmesg" }], highlight: ["dmesg"] },
      takeaway: "**dmesg**에 Translated가 보이면 변환 모드다",
      narration: "부팅 옵션을 본 뒤 dmesg에서 Default domain type 줄을 찾는다. Translated가 보이면 베어메탈 P2P에는 우려스럽다.",
      mentions: ["부팅 옵션", "dmesg"],
    },
    {
      label: "ACS",
      title: "브리지의 ACSCtl 줄을 본다",
      subtitle: "lspci 출력에서 찾는다",
      diagram: { nodes: [NOW, BOOT, DMESG, ACS], edges: [{ from: "boot", to: "dmesg" }, { from: "dmesg", to: "acs" }], highlight: ["acs"] },
      takeaway: "**ACSCtl**의 SrcValid+는 켜졌을 수 있다는 뜻이다",
      narration: "lspci에서 ACSCtl 줄을 찾아 SrcValid+가 보이면 그 브리지에서 ACS가 켜져 있을 수 있다.",
      mentions: ["ACSCtl"],
    },
    {
      label: "그룹",
      title: "그룹 번호와 type을 읽는다",
      subtitle: "readlink와 sysfs",
      diagram: { nodes: [NOW, BOOT, DMESG, ACS, GROUP], edges: [{ from: "boot", to: "dmesg" }, { from: "dmesg", to: "acs" }, { from: "acs", to: "group" }], highlight: ["group"] },
      takeaway: "**그룹 type**이 변환 여부를 알려 준다",
      narration: "readlink로 장치의 그룹을 찾고, 그 그룹 type 파일에서 identity인지 DMA인지 읽는다.",
      mentions: ["그룹 type"],
    },
    {
      label: "GPU 쌍",
      title: "topo 표는 OK여도 충분하지 않다",
      subtitle: "문서가 못박는 한계",
      diagram: { nodes: [NOW, BOOT, DMESG, ACS, GROUP, TOPO, NOTE], edges: [{ from: "boot", to: "dmesg" }, { from: "dmesg", to: "acs" }, { from: "acs", to: "group" }, { from: "group", to: "topo" }, { from: "topo", to: "note" }], highlight: ["topo", "note"] },
      takeaway: "**topo -p2p p**가 OK여도 IOMMU와 ACS는 따로 본다",
      narration: "GPU 쌍의 상태는 topo -p2p p로 보되, 정상이어도 완전한 점검은 아니어서 IOMMU와 ACS를 따로 확인한다.",
      mentions: ["topo -p2p p"],
    },
  ],
};
