import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: walk(3절). 요청자 3b:00.0, 장치 주소 0xFFE01000, 인텔 VT-d 구조(루트 표는 버스, 컨텍스트 표는 devfn, 4단계 표).
 * 인덱스는 맨 위 단계부터 0·3·511·1(본문 계산 장부와 같다). 읽기 2 + 4 = 6번, 한 번 100ns 가정 → 600ns(설명용 가정).
 * 배치는 뱀 모양: 한 칸씩 옆이나 아래로 이어진다.
 */
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[0], tone });
const ROOT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "root", label: "루트 표", role, x: C[1], y: R[0], tone });
const CTX = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ctx", label: "컨텍스트 표", role, x: C[1], y: R[1], tone: tone ?? "accent" });
const T0: ShortNode = { id: "t0", label: "맨 위 표", role: "칸 0을 읽음", x: C[0], y: R[1], tone: "accent" };
const T3: ShortNode = { id: "t3", label: "둘째 표", role: "칸 3을 읽음", x: C[0], y: R[2], tone: "accent" };
const T511: ShortNode = { id: "t511", label: "셋째 표", role: "칸 511을 읽음", x: C[1], y: R[2], tone: "accent" };
const T1: ShortNode = { id: "t1", label: "마지막 표", role: "칸 1을 읽음", x: C[1], y: R[3], tone: "accent" };
const PHYS: ShortNode = { id: "phys", label: "물리 주소", role: "쪽 번호 + 0x000", x: C[0], y: R[3], tone: "store" };
const CACHE: ShortNode = { id: "cache", label: "IOTLB", role: "자주 쓴 변환", x: C[1], y: R[0], tone: "accent" };

export const IOMMU_WALK_SHORT: ShortExplainerSpec = {
  id: "iommu-table-walk",
  tag: "IOMMU와 ACS",
  question: "장치 주소 하나를 바꾸려고 표를 몇 번 읽을까?",
  scenes: [
    {
      label: "요청",
      title: "요청자 번호로 루트 표와 컨텍스트 표를 읽습니다",
      subtitle: "NIC 3b:00.0이 0xFFE01000에 씁니다",
      diagram: {
        nodes: [NIC("0xFFE01000에 씀", "accent"), ROOT("버스 0x3b 칸", "accent"), CTX("devfn 0x00 칸")],
        edges: [{ from: "nic", to: "root" }, { from: "root", to: "ctx", label: "가리킴" }],
        pulses: [{ from: "nic", to: "root", kind: "request" }],
        highlight: ["root", "ctx"],
      },
      takeaway: "여기까지 메모리 읽기가 **2번**입니다",
      narration: "NIC가 낸 패킷의 요청자 번호 3b:00.0에서 버스 0x3b로 루트 표 칸을, devfn 0x00으로 컨텍스트 표 칸을 읽어 이 장치의 페이지 표 뿌리를 얻으니 읽기는 두 번입니다.",
      mentions: ["루트 표", "컨텍스트 표", "NIC"],
    },
    {
      label: "위 두 단",
      title: "주소를 9비트씩 잘라 위 단계부터 내려갑니다",
      subtitle: "인덱스는 0, 3, 511, 1 순서입니다",
      diagram: {
        nodes: [NIC("0xFFE01000에 씀", "muted"), ROOT("버스 0x3b 칸", "muted"), CTX("devfn 0x00 칸", "muted"), T0, T3],
        edges: [{ from: "ctx", to: "t0" }, { from: "t0", to: "t3", label: "내려감" }],
        highlight: ["t0", "t3"],
      },
      takeaway: "주소 0xFFE01000을 **9비트씩** 잘라 씁니다",
      narration: "아래 12비트 0x000은 페이지 안 위치로 남기고 나머지를 9비트씩 자르면, 맨 위 표에서는 칸 0을 읽고 둘째 표에서는 칸 3을 읽습니다.",
      mentions: ["맨 위 표", "둘째 표"],
    },
    {
      label: "아래 두 단",
      title: "아래 단계 둘을 더 읽습니다",
      subtitle: "인덱스 511과 1입니다",
      diagram: {
        nodes: [NIC("0xFFE01000에 씀", "muted"), ROOT("버스 0x3b 칸", "muted"), CTX("devfn 0x00 칸", "muted"), T0, T3, T511, T1],
        edges: [{ from: "t3", to: "t511" }, { from: "t511", to: "t1", label: "내려감" }],
        highlight: ["t511", "t1"],
      },
      takeaway: "네 단계를 내려가며 읽기가 **4번** 듭니다",
      narration: "셋째 표에서는 칸 511을, 마지막 표에서는 칸 1을 읽어 단계 넷을 모두 내려가고, 중간에 비어 있는 칸을 만나면 변환이 아니라 막힘이 됩니다.",
      mentions: ["셋째 표", "마지막 표"],
    },
    {
      label: "물리 주소",
      title: "마지막 칸의 쪽 번호에 0x000을 붙입니다",
      subtitle: "처음 보는 주소는 표를 여섯 번 읽습니다",
      diagram: {
        nodes: [NIC("0xFFE01000에 씀", "muted"), ROOT("버스 0x3b 칸", "muted"), CTX("devfn 0x00 칸", "muted"), T0, T3, T511, T1, PHYS],
        edges: [{ from: "t1", to: "phys" }],
        pulses: [{ from: "t1", to: "phys", kind: "payload" }],
        highlight: ["phys"],
      },
      takeaway: "읽기 여섯 번, 100ns로 가정하면 **600ns**입니다",
      narration: "마지막 표의 칸에 물리 페이지 번호가 있어 거기에 0x000을 붙이면 물리 주소가 되고, 캐시에 없는 주소는 읽기 여섯 번에 100ns씩 가정해 600ns가 듭니다.",
      mentions: ["물리 주소", "마지막 표"],
    },
    {
      label: "캐시",
      title: "자주 쓰는 변환은 캐시에 남겨 둡니다",
      subtitle: "일반적인 설계 이야기이고 이 글은 세부를 확인하지 못했습니다",
      diagram: {
        nodes: [NIC("또 같은 쪽에", "accent"), CACHE, PHYS],
        edges: [{ from: "nic", to: "cache" }, { from: "cache", to: "phys", label: "읽기 0번" }],
        pulses: [{ from: "nic", to: "cache", kind: "request" }, { from: "cache", to: "phys", kind: "payload", delay: 0.8 }],
        highlight: ["cache"],
      },
      takeaway: "캐시에 있으면 **추가 읽기가 없습니다**",
      narration: "NIC가 같은 페이지를 되풀이해 쓸 때는 IOMMU 안의 IOTLB에 남겨 둔 변환이 대부분 적중하므로, 표를 다시 읽지 않고 물리 주소를 곧바로 얻는 것이 일반적인 설계입니다.",
      mentions: ["IOTLB", "물리 주소", "NIC"],
    },
  ],
};
