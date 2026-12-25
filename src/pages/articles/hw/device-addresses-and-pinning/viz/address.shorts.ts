import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(같은 버퍼를 셋으로 부름) → virtual-physical(X→Y) → bus-address(Z→Y) → movement(이주) → pinning(고정).
 * 사례: 프로그램의 버퍼 buf를 NIC가 받는 길. X는 가상 주소, Y는 물리 주소, Z는 장치가 쓰는 버스 주소(리눅스 DMA 안내서의 이름).
 * 숫자 없는 그림이다. 칸 수 계산은 ../Count.tsx의 계산 장부가 맡는다.
 */

const PROG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "prog", label: "프로그램", role, x: C[0], y: R[0], tone });
const RAM = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "ram", label: "메모리", role, x: C[1], y: R[0], tone });
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[1], tone });
const XLATE: ShortNode = { id: "xlate", label: "변환기", role: "Z를 Y로 바꿈", x: C[1], y: R[1], tone: "accent" };
const PIN: ShortNode = { id: "pin", label: "고정", role: "Y를 제자리에", x: C[1], y: R[2], tone: "accent" };

export const ADDRESS_THREE_NAMES_SHORT: ShortExplainerSpec = {
  id: "address-three-names",
  tag: "같은 메모리, 세 주소",
  question: "프로그램의 buf와 NIC가 쓰는 주소는 어떻게 같은 메모리를 가리킬까?",
  scenes: [
    {
      label: "가상",
      title: "프로그램은 buf를 가상 주소 X로 압니다",
      subtitle: "CPU 안에서만 통하는 이름",
      diagram: {
        nodes: [PROG("buf = X")],
        marks: [{ x: 144, y: 74, text: "프로세스마다 따로 있는 번호", tone: "muted", anchor: "middle" }],
        highlight: ["prog"],
      },
      takeaway: "프로그램이 아는 이름은 **가상 주소** X뿐입니다",
      narration: "프로그램은 buf를 가상 주소 X로만 압니다. X는 이 프로세스 안에서만 뜻이 있는 번호라서, 칩 위의 어느 자리인지는 X만 봐서는 알 수 없습니다.",
      mentions: ["프로그램"],
    },
    {
      label: "물리",
      title: "CPU가 X를 물리 주소 Y로 바꿔 읽습니다",
      subtitle: "메모리 칩 위의 자리",
      diagram: {
        nodes: [PROG("buf = X"), RAM("페이지 Y")],
        edges: [{ from: "prog", to: "ram" }],
        pulses: [{ from: "prog", to: "ram", kind: "request" }],
        marks: [{ x: 144, y: 100, text: "CPU가 변환표를 보고 바꿈", tone: "muted", anchor: "middle" }],
        highlight: ["ram"],
      },
      takeaway: "CPU는 X를 **물리 주소** Y로 바꿔 접근합니다",
      narration: "CPU는 접근할 때마다 변환표를 보고 X를 Y로 바꾸는데, 이 Y가 같은 바이트가 메모리 칩에 실제로 놓인 자리입니다.",
      mentions: ["메모리"],
    },
    {
      label: "버스",
      title: "NIC는 CPU의 변환표를 쓰지 못합니다",
      subtitle: "장치가 쓰는 주소는 따로 있습니다",
      diagram: {
        nodes: [PROG("buf = X", "muted"), RAM("페이지 Y"), NIC("주소 Z에 씀")],
        edges: [{ from: "prog", to: "ram", dir: "none" }, { from: "nic", to: "ram", label: "Z", labelSide: "flip" }],
        pulses: [{ from: "nic", to: "ram", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "장치는 **버스 주소** Z로 메모리를 부릅니다",
      narration: "NIC는 CPU의 변환을 거치지 않고 버스에 실을 주소 Z를 쓰는데, 이 Z가 가리키는 곳이 프로그램의 buf와 같은 바이트여야 합니다.",
      mentions: ["NIC", "Z"],
    },
    {
      label: "변환",
      title: "Z는 변환기를 지나 Y가 됩니다",
      subtitle: "변환기는 IOMMU이거나 단순한 오프셋입니다",
      diagram: {
        nodes: [PROG("buf = X", "muted"), RAM("페이지 Y"), NIC("주소 Z에 씀"), XLATE],
        edges: [{ from: "prog", to: "ram", dir: "none" }, { from: "nic", to: "xlate", label: "Z" }, { from: "xlate", to: "ram", label: "Y", labelSide: "flip" }],
        pulses: [{ from: "nic", to: "xlate", kind: "payload" }, { from: "xlate", to: "ram", kind: "payload", delay: 0.8 }],
        highlight: ["xlate"],
      },
      takeaway: "**변환기**가 Z를 Y로 바꿔 같은 바이트에 닿습니다",
      narration: "NIC가 보낸 Z는 변환기를 지나 Y가 됩니다. IOMMU가 없는 시스템에서는 Z와 Y가 우연히 같을 수도 있지만, 일반적으로는 다릅니다.",
      mentions: ["변환기", "Z", "Y"],
    },
    {
      label: "이주",
      title: "커널이 페이지를 옮기면 Z는 빈 곳을 가리킵니다",
      subtitle: "장치는 한 번 받은 Z를 계속 씁니다",
      diagram: {
        nodes: [PROG("buf = X", "muted"), RAM("Y가 비워짐", "warn"), NIC("옛 Z에 계속 씀", "warn"), XLATE],
        edges: [{ from: "prog", to: "ram", dir: "none" }, { from: "nic", to: "xlate", label: "Z" }, { from: "xlate", to: "ram", label: "옛 Y", labelSide: "flip" }],
        pulses: [{ from: "nic", to: "xlate", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "데이터는 새 자리 Y′로 이주", tone: "warn", anchor: "middle" }],
        highlight: ["ram"],
      },
      takeaway: "페이지가 **이주**하면 NIC의 쓰기가 엉뚱한 곳에 갑니다",
      narration: "커널이 메모리를 정리하느라 페이지를 새 자리로 옮겨도 프로그램은 새 자리를 읽으면 그만이지만, NIC는 옛 주소 Z를 계속 써서 이제 남이 쓰는 자리에 데이터를 씁니다.",
      mentions: ["NIC", "이주"],
    },
    {
      label: "고정",
      title: "장치에 주소를 넘기기 전에 페이지를 고정합니다",
      subtitle: "옮기지도 내보내지도 못하게 묶습니다",
      diagram: {
        nodes: [PROG("buf = X", "muted"), RAM("Y가 제자리"), NIC("Z에 씀"), XLATE, PIN],
        edges: [{ from: "prog", to: "ram", dir: "none" }, { from: "nic", to: "xlate", label: "Z" }, { from: "xlate", to: "ram", label: "Y", labelSide: "flip" }, { from: "pin", to: "xlate", label: "묶음" }],
        pulses: [{ from: "nic", to: "xlate", kind: "payload" }],
        highlight: ["pin"],
      },
      takeaway: "**고정**하면 Y가 움직이지 않아 Z가 계속 맞습니다",
      narration: "드라이버가 등록할 때 페이지를 고정해 커널이 옮기거나 내보내지 못하게 하면, NIC가 한 번 받은 Z는 등록이 풀릴 때까지 같은 Y를 가리킵니다.",
      mentions: ["고정", "Z", "Y"],
    },
  ],
};
