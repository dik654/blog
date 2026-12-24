import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: which-layer-open. "이더넷 기반"이라는 말이 가리키는 층이 갈래마다 다르다.
 * 세 갈래: 스위치만 범용(NIC·전송 자체 제작) / 전부 표준 부품(배선·설정·운영이 차이) / 포트만 이더넷(안쪽은 한 공급자).
 */

const NIC = (role: string) => ({ id: "nic", label: "서버 NIC", role, x: C[0], y: R[0] });
const SW = (role: string) => ({ id: "sw", label: "스위치", role, x: C[1], y: R[0] });
const WIDE = 284;
const A = (role: string, tone?: "base" | "accent" | "store" | "muted" | "warn") => ({ id: "a", label: "A 스위치만 범용", role, x: 2, y: R[1], w: WIDE, tone });
const B = (role: string, tone?: "base" | "accent" | "store" | "muted" | "warn") => ({ id: "b", label: "B 전부 표준 부품", role, x: 2, y: R[2], w: WIDE, tone });
const Cc = (role: string, tone?: "base" | "accent" | "store" | "muted" | "warn") => ({ id: "c", label: "C 포트만 이더넷", role, x: 2, y: R[3], w: WIDE, tone });

export const WHICH_LAYER_OPEN_SHORT: ShortExplainerSpec = {
  id: "ethernet-which-layer-open",
  tag: "사례 · 열린 층",
  question: "\"이더넷 기반\"이라는 제품에서 무엇을 물어야 할까?",
  scenes: [
    {
      label: "겉",
      title: "겉은 모두 이더넷입니다",
      subtitle: "서버 NIC와 스위치를 잇는 포트",
      diagram: {
        nodes: [NIC("이더넷 포트"), SW("이더넷 포트"), { id: "eth", label: "이더넷 포트", role: "겉으로는 같은 연결", x: 2, y: R[1], w: WIDE, tone: "store" }],
        edges: [{ from: "nic", to: "sw", dir: "both" }],
        highlight: ["eth"],
      },
      takeaway: "포트만 보면 모두 **이더넷**입니다",
      narration: "서버 NIC와 스위치를 잇는 이더넷 포트는 모두 같아 겉으로는 구분되지 않습니다. 차이는 어느 층을 직접 만들었느냐에 있습니다.",
      mentions: ["서버 NIC", "스위치", "이더넷 포트"],
    },
    {
      label: "A",
      title: "A는 스위치만 평범하고 NIC가 특수합니다",
      subtitle: "AWS, Google, Alibaba의 선택",
      diagram: {
        nodes: [NIC("전송을 직접 만듦"), SW("평범한 해시"), A("NIC·전송은 자체 제작", "accent")],
        edges: [{ from: "nic", to: "sw", dir: "both" }],
        highlight: ["a"],
      },
      takeaway: "스위치는 갈아끼우되 **NIC**는 직접 만듭니다",
      narration: "AWS, Google, Alibaba는 스위치를 평범하게 두고 서버 NIC와 전송을 직접 만들었습니다. 스위치 공급자는 바꿀 수 있지만 NIC를 설계할 인력이 있어야 합니다.",
      mentions: ["서버 NIC", "스위치"],
    },
    {
      label: "B",
      title: "B는 전부 표준 부품이고 운영이 다릅니다",
      subtitle: "배선, 배치, 설정, 점검",
      diagram: {
        nodes: [NIC("표준 RoCE NIC"), SW("표준 스위치"), A("NIC·전송은 자체 제작", "muted"), B("배선·설정·운영이 차이", "accent")],
        edges: [{ from: "nic", to: "sw", dir: "both" }],
        highlight: ["b"],
      },
      takeaway: "살 수 있는 부품으로 **운영**에서 차이를 냅니다",
      narration: "Meta의 RoCE 학습 망과 Oracle은 살 수 있는 서버 NIC와 스위치를 쓰고 배선, 배치, 혼잡 설정에서 차이를 냈습니다. 직접 짓는 쪽이 가져갈 것은 대부분 여기서 나옵니다.",
      mentions: ["서버 NIC", "스위치"],
    },
    {
      label: "C",
      title: "C는 바깥 포트만 이더넷입니다",
      subtitle: "안쪽 규약은 한 공급자의 것",
      diagram: {
        nodes: [NIC("표준 RoCE NIC"), SW("포트는 이더넷"), A("NIC·전송은 자체 제작", "muted"), B("배선·설정·운영이 차이", "muted"), Cc("안쪽은 한 공급자 것", "accent")],
        edges: [{ from: "nic", to: "sw", dir: "both" }],
        highlight: ["c"],
      },
      takeaway: "운영체제가 열려도 **안쪽**은 닫혀 있을 수 있습니다",
      narration: "스케줄드 패브릭과 NVIDIA Spectrum-X는 서버 쪽 포트가 표준 이더넷입니다. 스위치 안쪽의 셀과 크레딧 규약, 또는 스위치와 NIC의 짝은 한 공급자의 것입니다.",
      mentions: ["스위치"],
    },
    {
      label: "질문",
      title: "다른 회사 장비를 섞으면 무엇이 남나요",
      subtitle: "갈래마다 답이 다릅니다",
      diagram: {
        nodes: [NIC("섞어 쓸 수 있나?"), SW("섞어 쓸 수 있나?"), A("스위치 교체는 자유", "base"), B("부품 선택은 자유", "base"), Cc("공급자에 묶임", "warn")],
        edges: [{ from: "nic", to: "sw", dir: "both" }],
        highlight: ["nic", "sw"],
      },
      takeaway: "**섞었을 때 남는 기능**이 범용의 진짜 뜻입니다",
      narration: "물을 것은 이더넷인지가 아니라 다른 회사 스위치나 서버 NIC와 섞었을 때 어떤 기능이 남는지입니다. A는 스위치 교체가 자유롭고 B는 부품 선택이 자유로우며 C는 공급자에 묶입니다.",
      mentions: ["서버 NIC", "스위치"],
    },
  ],
};
