import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: order. 아래 구간부터 '정상일 때의 값'을 읽어 올라가는 순서. 왼쪽은 구간, 오른쪽은 읽은 증거다. */

export const ORDER_PROOF_SHORT: ShortExplainerSpec = {
  id: "devio-order",
  tag: "장치 I/O 경로 진단",
  question: "무엇부터 확인할까?",
  scenes: [
    {
      label: "링크",
      title: "맨 아래는 링크와 배치의 값",
      subtitle: "LnkSta와 LnkCap이 같은지 읽는다",
      diagram: {
        nodes: [
          { id: "link", label: "링크와 배치", role: "폭·세대·자리", x: C[0], y: R[3], tone: "accent" },
          { id: "linkv", label: "읽은 값", role: "Sta = Cap", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "link", to: "linkv", dir: "forward" }],
        pulses: [{ from: "link", to: "linkv", kind: "request" }],
        marks: [{ x: 144, y: 14, text: "아래에서 위로 읽는다", tone: "muted", anchor: "middle" }],
        highlight: ["link", "linkv"],
      },
      takeaway: "오류가 없다는 것은 **읽은 값**이 아니다",
      narration: "링크와 배치가 정상이라는 증거는 LnkSta가 LnkCap과 같다는 읽은 값이다. 오류가 없다는 사실만으로는 모자란다.",
      mentions: ["링크와 배치", "읽은 값"],
    },
    {
      label: "문지기",
      title: "그 위는 문지기의 기본 도메인",
      subtitle: "변환 모드가 아닌지 읽는다",
      diagram: {
        nodes: [
          { id: "link", label: "링크와 배치", role: "폭·세대·자리", x: C[0], y: R[3], tone: "base" },
          { id: "linkv", label: "읽은 값", role: "Sta = Cap", x: C[1], y: R[3], tone: "base" },
          { id: "gate", label: "문지기", role: "IOMMU·ACS", x: C[0], y: R[2], tone: "accent" },
          { id: "gatev", label: "기본 도메인", role: "변환이 아님", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "link", to: "gate", dir: "forward" }, { from: "gate", to: "gatev", dir: "forward" }],
        pulses: [{ from: "gate", to: "gatev", kind: "request" }],
        highlight: ["gate", "gatev"],
      },
      takeaway: "**문지기**는 기본 도메인 줄로 읽는다",
      narration: "문지기가 정상이라는 증거는 기본 도메인이 변환이 아니라는 줄이다. 아래 구간을 확인한 다음에 읽는다.",
      mentions: ["문지기", "기본 도메인"],
    },
    {
      label: "직접 길",
      title: "NIC와 GPU 사이는 열렸는지 본다",
      subtitle: "직접 길이 실제로 열렸는지가 질문이다",
      diagram: {
        nodes: [
          { id: "link", label: "링크와 배치", role: "폭·세대·자리", x: C[0], y: R[3], tone: "base" },
          { id: "linkv", label: "읽은 값", role: "Sta = Cap", x: C[1], y: R[3], tone: "base" },
          { id: "gate", label: "문지기", role: "IOMMU·ACS", x: C[0], y: R[2], tone: "base" },
          { id: "gatev", label: "기본 도메인", role: "변환이 아님", x: C[1], y: R[2], tone: "base" },
          { id: "nic", label: "NIC와 GPU", role: "직접 길", x: C[0], y: R[1], tone: "accent" },
          { id: "nicv", label: "열렸는지", role: "실제로 확인", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "gate", to: "nic", dir: "forward" }, { from: "nic", to: "nicv", dir: "forward" }],
        pulses: [{ from: "nic", to: "nicv", kind: "request" }],
        highlight: ["nic", "nicv"],
      },
      takeaway: "**NIC와 GPU** 사이는 실제로 열렸는지 본다",
      narration: "그 위의 NIC와 GPU 사이에서는 직접 길이 실제로 열렸는지를 확인한다.",
      mentions: ["NIC와 GPU", "직접 길"],
    },
    {
      label: "라이브러리",
      title: "맨 위에서 고른 전송을 읽는다",
      subtitle: "로그 줄에 무엇이 찍혔나",
      diagram: {
        nodes: [
          { id: "link", label: "링크와 배치", role: "폭·세대·자리", x: C[0], y: R[3], tone: "base" },
          { id: "linkv", label: "읽은 값", role: "Sta = Cap", x: C[1], y: R[3], tone: "base" },
          { id: "gate", label: "문지기", role: "IOMMU·ACS", x: C[0], y: R[2], tone: "base" },
          { id: "gatev", label: "기본 도메인", role: "변환이 아님", x: C[1], y: R[2], tone: "base" },
          { id: "nic", label: "NIC와 GPU", role: "직접 길", x: C[0], y: R[1], tone: "base" },
          { id: "nicv", label: "열렸는지", role: "실제로 확인", x: C[1], y: R[1], tone: "base" },
          { id: "lib", label: "라이브러리", role: "고른 전송", x: C[0], y: R[0], tone: "accent" },
          { id: "libv", label: "로그 줄", role: "소켓 말고 IB", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "nic", to: "lib", dir: "forward" }, { from: "lib", to: "libv", dir: "forward" }],
        pulses: [{ from: "lib", to: "libv", kind: "request" }],
        highlight: ["lib", "libv"],
      },
      takeaway: "**라이브러리**의 증거는 로그 줄이다",
      narration: "라이브러리가 정상이라는 증거는 로그 줄에 소켓 대신 IB가 찍혀 있다는 사실이다.",
      mentions: ["라이브러리", "로그 줄", "IB"],
    },
    {
      label: "변수",
      title: "환경 변수는 맨 나중에 만진다",
      subtitle: "변수는 맨 위 구간의 선택일 뿐",
      diagram: {
        nodes: [
          { id: "link", label: "링크와 배치", role: "폭·세대·자리", x: C[0], y: R[3], tone: "base" },
          { id: "linkv", label: "읽은 값", role: "Sta = Cap", x: C[1], y: R[3], tone: "base" },
          { id: "gate", label: "문지기", role: "IOMMU·ACS", x: C[0], y: R[2], tone: "base" },
          { id: "gatev", label: "기본 도메인", role: "변환이 아님", x: C[1], y: R[2], tone: "base" },
          { id: "nic", label: "NIC와 GPU", role: "직접 길", x: C[0], y: R[1], tone: "base" },
          { id: "nicv", label: "열렸는지", role: "실제로 확인", x: C[1], y: R[1], tone: "base" },
          { id: "lib", label: "라이브러리", role: "고른 전송", x: C[0], y: R[0], tone: "accent" },
          { id: "libv", label: "로그 줄", role: "소켓 말고 IB", x: C[1], y: R[0], tone: "base" },
        ],
        highlight: ["lib"],
      },
      takeaway: "아래가 틀리면 변수를 바꿔도 **병목**이 남는다",
      narration: "환경 변수는 라이브러리 구간의 선택일 뿐이다. 링크와 배치가 틀려 있으면 아무리 바꿔도 같은 병목이 남는다.",
      mentions: ["라이브러리", "링크와 배치"],
      textOnly: ["병목"],
    },
  ],
};
